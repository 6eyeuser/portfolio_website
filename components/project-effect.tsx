"use client";

import { useEffect, useRef } from "react";
import type { ProjectEffect as Effect } from "@/content/schema";

const CAPTIONS: Record<Effect, string> = {
  sql: "bird dev · execution-guided",
  router: "p .737 · 17% cost cut",
  terminal: "docker · 9/10 tasks",
  trading: "voice → order",
  settlement: "prisma tx · acid",
  vision: "yolo11 · map 69.5",
  text: "bert · liar",
  orbit: "ekf · virtual lock",
  pipeline: "6 stages · cited answers",
  outreach: "industry → sent mail",
  ledger: "rls · 25.6 s → 0.67 s",
};

/**
 * Instrument palette: white structure over black, with up to two muted signal
 * hues. Tone 0 is always the ink, tone 1 and tone 2 are the scene's channels
 * (enter/exit, up/down, cheap/strong). Keeping it to four colours is what makes
 * eleven different scenes read as one professional set.
 */
const INK = "#e9ebee";
const GREEN = "#4cc38a";
const RED = "#e06a62";
const BLUE = "#6d92e8";

const TONES: Record<Effect, [string, string]> = {
  sql: [BLUE, GREEN],
  router: [BLUE, GREEN],
  terminal: [GREEN, BLUE],
  trading: [RED, GREEN],
  settlement: [GREEN, BLUE],
  vision: [BLUE, GREEN],
  text: [RED, GREEN],
  orbit: [BLUE, GREEN],
  pipeline: [BLUE, GREEN],
  outreach: [GREEN, BLUE],
  ledger: [BLUE, GREEN],
};

/** The stage every scene is drawn on. */
const STAGE_BG = "#08090b";

const MONO = 'ui-monospace, SFMono-Regular, Menlo, "Courier New", monospace';

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const mod = (value: number, span: number) => ((value % span) + span) % span;
const easeInOut = (value: number) => {
  const t = clamp01(value);
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};
/** Fade a travelling packet in and out so it never pops at either end. */
const envelope = (value: number) => Math.sin(Math.PI * clamp01(value));

function hexToRgb(hex: string): [number, number, number] | null {
  const value = hex.trim();
  if (/^#[0-9a-f]{6}$/i.test(value)) {
    return [parseInt(value.slice(1, 3), 16), parseInt(value.slice(3, 5), 16), parseInt(value.slice(5, 7), 16)];
  }
  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return [
      parseInt(`${value[1]}${value[1]}`, 16),
      parseInt(`${value[2]}${value[2]}`, 16),
      parseInt(`${value[3]}${value[3]}`, 16),
    ];
  }
  return null;
}

/** Resolve a token colour at an alpha; canvas gradients need a real colour string. */
function mix(color: string, alpha: number) {
  const rgb = hexToRgb(color);
  if (rgb) return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  return `color-mix(in srgb, ${color.trim()} ${Math.round(alpha * 100)}%, transparent)`;
}


type ShapeOptions = {
  fill?: number;
  stroke?: number;
  r?: number;
  lw?: number;
  /** Fill with a tone gradient instead of a flat wash. */
  gradient?: boolean;
  /** 0 = accent, 1 = secondary hue, 2 = tertiary hue. */
  tone?: number;
};

/**
 * Thin drawing layer over the 2D context. Scenes stay in 0–1 coordinates and
 * the painter handles device pixels, the palette, and type sizes, so eight very
 * different scenes still share one visual language.
 */
class Painter {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly hues: [string, string];
  private tones: string[] = [INK, INK, INK];
  private pattern: HTMLCanvasElement | null = null;
  private dpr = 1;
  /** Horizontal extent the composition is drawn into, centred in the frame. */
  private stage = 1;
  private offset = 0;

  width = 1;
  height = 1;
  scale = 1;

  constructor(ctx: CanvasRenderingContext2D, hues: [string, string]) {
    this.ctx = ctx;
    this.hues = hues;
  }

  private tone(index = 0) {
    return this.tones[index] ?? this.tones[0] ?? INK;
  }

  private X(value: number) {
    return this.offset + value * this.stage;
  }

  private W(value: number) {
    return value * this.stage;
  }

  private Y(value: number) {
    return value * this.height;
  }

  private round(x: number, y: number, w: number, h: number, r: number) {
    const ctx = this.ctx;
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  /** Rebuild the stage: solid black, faint grid, two soft signal glows. */
  update(dpr: number) {
    this.dpr = dpr;
    this.tones = [INK, this.hues[0], this.hues[1]];
    // A 6:1 banner would stretch every scene flat, so the composition keeps a
    // sane aspect and sits centred in the frame instead.
    this.stage = Math.min(this.width, this.height * 3.4);
    this.offset = (this.width - this.stage) / 2;
    this.scale = Math.min(2, Math.max(1, this.stage / 320));
    this.pattern = this.buildPattern();
  }

  resize(width: number, height: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
  }

  private buildPattern() {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(this.width * this.dpr));
    canvas.height = Math.max(1, Math.round(this.height * this.dpr));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Flat black stage: the scene should read like an instrument, not art.
    ctx.fillStyle = STAGE_BG;
    ctx.fillRect(0, 0, this.width, this.height);

    const span = Math.max(this.width, this.height);
    const pools: [number, number, number, number, number][] = [
      [0.12, -0.06, 0.85, 0.06, 1],
      [0.94, 1.04, 0.7, 0.05, 2],
    ];
    pools.forEach(([cx, cy, reach, strength, tone]) => {
      const x = this.width * cx;
      const y = this.height * cy;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, span * reach);
      glow.addColorStop(0, mix(this.tone(tone), strength));
      glow.addColorStop(0.55, mix(this.tone(tone), strength * 0.3));
      glow.addColorStop(1, mix(this.tone(tone), 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, this.width, this.height);
    });

    ctx.fillStyle = INK;
    ctx.globalAlpha = 0.14;
    const gap = 18;
    for (let x = gap; x < this.width; x += gap) {
      for (let y = gap; y < this.height; y += gap) {
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Gentle corner vignette so the frame edges recede.
    const vignette = ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      span * 0.25,
      this.width / 2,
      this.height / 2,
      span * 0.85,
    );
    vignette.addColorStop(0, "rgba(8, 9, 11, 0)");
    vignette.addColorStop(1, "rgba(8, 9, 11, 0.55)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.globalAlpha = 1;
    return canvas;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  backdrop() {
    if (this.pattern) this.ctx.drawImage(this.pattern, 0, 0, this.width, this.height);
  }

  line(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    alpha = 0.3,
    width = 1,
    dash?: number[],
    tone = 0,
  ) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.tone(tone);
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash.map((value) => value * this.scale));
    ctx.beginPath();
    ctx.moveTo(this.X(x1), this.Y(y1));
    ctx.lineTo(this.X(x2), this.Y(y2));
    ctx.stroke();
    ctx.restore();
  }

  path(
    points: [number, number][],
    alpha = 0.4,
    width = 1,
    dash?: number[],
    glow = 0,
    tone = 0,
  ) {
    const first = points[0];
    if (!first) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.tone(tone);
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash.map((value) => value * this.scale));
    if (glow > 0) {
      ctx.shadowColor = this.tone(tone);
      ctx.shadowBlur = glow * this.scale;
    }
    ctx.beginPath();
    ctx.moveTo(this.X(first[0]), this.Y(first[1]));
    for (const point of points.slice(1)) {
      ctx.lineTo(this.X(point[0]), this.Y(point[1]));
    }
    ctx.stroke();
    ctx.restore();
  }

  curve(
    x1: number,
    y1: number,
    cx: number,
    cy: number,
    x2: number,
    y2: number,
    alpha = 0.3,
    width = 1,
    dash?: number[],
    tone = 0,
  ) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.tone(tone);
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash.map((value) => value * this.scale));
    ctx.beginPath();
    ctx.moveTo(this.X(x1), this.Y(y1));
    ctx.quadraticCurveTo(this.X(cx), this.Y(cy), this.X(x2), this.Y(y2));
    ctx.stroke();
    ctx.restore();
  }

  ellipse(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    alpha = 0.4,
    width = 1,
    dash?: number[],
    tone = 0,
  ) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.tone(tone);
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash.map((value) => value * this.scale));
    ctx.beginPath();
    ctx.ellipse(this.X(cx), this.Y(cy), this.W(rx), this.Y(ry), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  shape(points: [number, number][], options: ShapeOptions = {}) {
    const first = points[0];
    if (!first) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.X(first[0]), this.Y(first[1]));
    for (const point of points.slice(1)) {
      ctx.lineTo(this.X(point[0]), this.Y(point[1]));
    }
    ctx.closePath();
    if (options.fill !== undefined) {
      ctx.globalAlpha = options.fill;
      if (options.gradient) {
        const gradient = ctx.createLinearGradient(0, this.Y(0), 0, this.Y(1));
        gradient.addColorStop(0, this.tone(options.tone ?? 0));
        gradient.addColorStop(1, mix(this.tone((options.tone ?? 0) + 1), 0));
        ctx.fillStyle = gradient;
      } else {
        ctx.fillStyle = this.tone(options.tone ?? 0);
      }
      ctx.fill();
    }
    if (options.stroke !== undefined) {
      ctx.globalAlpha = options.stroke;
      ctx.strokeStyle = this.tone(options.tone ?? 0);
      ctx.lineWidth = options.lw ?? 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  rect(x: number, y: number, w: number, h: number, options: ShapeOptions = {}) {
    const px = this.X(x);
    const py = this.Y(y);
    const pw = this.W(w);
    const ph = this.Y(h);
    const radius = this.roundRadius(options.r ?? 3);
    const ctx = this.ctx;
    const tone = options.tone ?? 0;

    ctx.save();
    this.round(px, py, pw, ph, radius);

    if (options.fill !== undefined) {
      ctx.globalAlpha = options.fill;
      if (options.gradient) {
        const gradient = ctx.createLinearGradient(px, py, px + pw, py + ph);
        gradient.addColorStop(0, this.tone(tone));
        gradient.addColorStop(0.6, mix(this.tone(tone + 1), 0.85));
        gradient.addColorStop(1, mix(this.tone(tone + 1), 0.35));
        ctx.fillStyle = gradient;
      } else {
        ctx.fillStyle = this.tone(tone);
      }
      ctx.fill();
    }

    if (options.stroke !== undefined) {
      ctx.globalAlpha = options.stroke;
      ctx.strokeStyle = this.tone(tone);
      ctx.lineWidth = options.lw ?? 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  panel(x: number, y: number, w: number, h: number, stroke = 0.26, tone = 0) {
    this.rect(x, y, w, h, { fill: 0.04, stroke, r: 4, tone });
  }

  dot(x: number, y: number, radius: number, alpha = 1, glow = 0, tone = 0) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.tone(tone);
    if (glow > 0) {
      ctx.shadowColor = this.tone(tone);
      ctx.shadowBlur = glow * this.scale;
    }
    ctx.beginPath();
    ctx.arc(this.X(x), this.Y(y), Math.max(0.6, radius * this.scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  bar(x: number, y: number, w: number, h: number, value: number, alpha = 0.5, tone = 0) {
    this.rect(x, y, w, h, { fill: 0.05, r: h * 0.5, tone });
    const filled = clamp01(value);
    if (filled > 0.001) {
      const ctx = this.ctx;
      ctx.save();
      const px = this.X(x);
      const pw = Math.max(this.W(w) * filled, 2);
      const gradient = ctx.createLinearGradient(px, 0, px + pw, 0);
      gradient.addColorStop(0, mix(this.tone(tone), alpha));
      gradient.addColorStop(1, mix(this.tone(tone + 1), alpha));
      this.round(px, this.Y(y), pw, this.Y(h), this.Y(h) * 0.5);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.restore();
    }
  }

  label(text: string, x: number, y: number, alpha = 0.55, size = 7.5, tone = 0) {
    const ctx = this.ctx;
    const px = Math.max(5.5, size * this.scale);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.tone(tone);
    ctx.font = `500 ${px}px ${MONO}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    const spaced = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
    if ("letterSpacing" in ctx) spaced.letterSpacing = "0.04em";
    ctx.fillText(text, this.X(x), this.Y(y));
    ctx.restore();
  }

  labelRight(text: string, x: number, y: number, alpha = 0.55, size = 7.5, tone = 0) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.tone(tone);
    ctx.font = `500 ${Math.max(5.5, size * this.scale)}px ${MONO}`;
    ctx.textAlign = "right";
    ctx.fillText(text, this.X(x), this.Y(y));
    ctx.restore();
  }

  check(x: number, y: number, size: number, progress: number, alpha = 0.8, tone = 0) {
    const s = size * clamp01(progress);
    if (s <= 0.001) return;
    const first = clamp01(s / 0.45);
    const second = clamp01((s - 0.45) / 0.55);
    const a: [number, number] = [x - size * 0.42, y];
    const b: [number, number] = [x - size * 0.08, y + size * 0.34];
    const c: [number, number] = [x + size * 0.46, y - size * 0.4];
    const firstStop: [number, number] = [
      a[0] + (b[0] - a[0]) * first,
      a[1] + (b[1] - a[1]) * first,
    ];
    this.path([a, firstStop], alpha, 1.4 * this.scale, undefined, 0, tone);
    if (second > 0) {
      const secondStop: [number, number] = [
        b[0] + (c[0] - b[0]) * second,
        b[1] + (c[1] - b[1]) * second,
      ];
      this.path([b, secondStop], alpha, 1.4 * this.scale, undefined, 0, tone);
    }
  }

  /** Small corner ticks, the "tracking box" motif used by the vision scenes. */
  ticks(x: number, y: number, w: number, h: number, alpha = 0.5, size = 0.02, tone = 0) {
    const corners: [number, number, number, number][] = [
      [x, y, 1, 1],
      [x + w, y, -1, 1],
      [x, y + h, 1, -1],
      [x + w, y + h, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      this.line(cx, cy, cx + size * dx, cy, alpha, 1, undefined, tone);
      this.line(cx, cy, cx, cy + size * dy, alpha, 1, undefined, tone);
    }
  }

  private roundRadius(r: number) {
    return r * this.scale;
  }
}

type Scene = (time: number, g: Painter) => void;

const scenes: Record<Effect, Scene> = {
  /* Text-to-SQL: a typed question, the schema it joins against, and the SQL
     that gets written out before rows come back. */
  sql: (t, g) => {
    const loop = mod(t, 9);
    const question = "avg salary by dept, 2026";
    const typed = question.slice(0, Math.ceil(question.length * clamp01(loop / 3.2)));
    const caret = loop < 3.2 && mod(t, 0.9) < 0.5 ? "▌" : "";

    g.panel(0.03, 0.14, 0.28, 0.30, 0.26, 0);
    g.label("ask", 0.05, 0.225, 0.45, 6.5, 0);
    g.label(`${typed}${caret}`, 0.05, 0.34, 0.9, 7.5, 0);

    const tables = ["employees", "salaries", "departments"];
    const activeChip = Math.floor(mod(t * 0.9, 3));
    tables.forEach((name, i) => {
      const y = 0.54 + i * 0.14;
      const active = i === activeChip;
      const tone = (i % 2) + 1;
      g.rect(0.03, y, 0.28, 0.10, {
        stroke: active ? 0.5 : 0.16,
        fill: active ? 0.1 : 0.025,
        r: 3,
        tone,
      });
      g.label(name, 0.05, y + 0.066, active ? 0.9 : 0.45, 6.8, tone);
      g.line(0.315, y + 0.05, 0.385, 0.62 - i * 0.05, active ? 0.4 : 0.12, 1, [1.5, 2.5], tone);
    });

    g.panel(0.38, 0.14, 0.59, 0.56, 0.32, 0);
    g.label("execution-guided sql", 0.4, 0.225, 0.42, 6.5, 0);

    const lines = [
      "SELECT dept, AVG(salary)",
      "FROM employees",
      "JOIN dept USING (d_id)",
      "GROUP BY dept;",
    ];
    const reveal = clamp01((loop - 3.4) / 2.2) * lines.length;
    const whole = Math.floor(reveal);
    lines.forEach((line, i) => {
      if (i > whole) return;
      const chars = i < whole ? line.length : Math.ceil(line.length * (reveal - i));
      g.label(line.slice(0, chars), 0.4, 0.33 + i * 0.075, i === whole ? 0.95 : 0.62, 6.8, 0);
    });

    const rows = clamp01((loop - 5.6) / 1.4) * 3;
    for (let i = 0; i < 3; i += 1) {
      const y = 0.76 + i * 0.05;
      const on = clamp01(rows - i);
      g.rect(0.38, y, 0.59, 0.042, { fill: 0.02 + on * 0.09, r: 2, tone: 1 });
      g.rect(0.4, y + 0.014, (0.1 + i * 0.045) * (0.4 + on * 0.6), 0.014, {
        fill: 0.25 + on * 0.5,
        r: 1,
        tone: 1,
      });
    }
    g.label("4 rows · 10.28 s · 99.0% parse", 0.4, 0.965, 0.45, 6.2, 2);
  },

  /* Cost-quality router: requests split between a cheap and a strong model,
     with the measured trade shown underneath. */
  router: (t, g) => {
    const pills = [0.18, 0.4, 0.62];
    pills.forEach((y, i) => {
      const active = Math.floor(mod(t * 0.8, 3)) === i;
      g.rect(0.03, y, 0.15, 0.12, {
        stroke: active ? 0.45 : 0.18,
        fill: active ? 0.08 : 0.025,
        r: 3,
        tone: 0,
      });
      g.label("req", 0.05, y + 0.077, active ? 0.85 : 0.42, 6.5, 0);
      g.line(0.18, y + 0.06, 0.285, 0.42, 0.16, 1, [2, 3], 0);
    });

    g.curve(0.44, 0.42, 0.53, 0.3, 0.62, 0.28, 0.22, 1, [2, 3], 2);
    g.curve(0.44, 0.42, 0.53, 0.62, 0.62, 0.66, 0.22, 1, [2, 3], 1);

    g.rect(0.285, 0.3, 0.155, 0.24, { stroke: 0.45, fill: 0.08, r: 4, tone: 2 });
    g.label("router", 0.305, 0.395, 0.88, 6.6, 2);
    g.label("p .737", 0.305, 0.475, 0.5, 6.2, 2);

    const ring = mod(t, 2.4) / 2.4;
    g.rect(0.285 - ring * 0.03, 0.3 - ring * 0.03, 0.155 + ring * 0.06, 0.24 + ring * 0.06, {
      stroke: 0.26 * (1 - ring),
      r: 4,
      tone: 2,
    });

    const cheapActive = Math.floor(mod(t, 5.6) / 2.8) === 0;
    const models = [
      {
        x: 0.62,
        y: 0.16,
        label: "cheap · 8B",
        note: "$0.0004 / 1k",
        active: cheapActive,
        tone: 2,
      },
      {
        x: 0.62,
        y: 0.54,
        label: "strong · 70B",
        note: "$0.0021 / 1k",
        active: !cheapActive,
        tone: 1,
      },
    ];
    for (const model of models) {
      g.rect(model.x, model.y, 0.35, 0.24, {
        stroke: model.active ? 0.5 : 0.16,
        fill: model.active ? 0.09 : 0.02,
        r: 4,
        tone: model.tone,
      });
      g.label(model.label, model.x + 0.022, model.y + 0.085, model.active ? 0.9 : 0.45, 6.6, model.tone);
      g.label(model.note, model.x + 0.022, model.y + 0.16, 0.45, 6, model.tone);
      g.bar(model.x + 0.022, model.y + 0.185, 0.2, 0.014, model.active ? 0.85 : 0.28, 0.5, model.tone);
    }

    for (let i = 0; i < 3; i += 1) {
      const phase = mod(t * 0.42 + i / 3, 1);
      const start = 0.24 + i * 0.22;
      const cheap = i % 3 === 0;
      const target = cheap ? 0.66 : 0.28;
      if (phase < 0.45) {
        const p = easeInOut(phase / 0.45);
        g.dot(0.18 + 0.105 * p, start + (0.42 - start) * p, 1.4, envelope(phase / 0.45) * 0.95, 6, 0);
      } else {
        const p = easeInOut((phase - 0.45) / 0.55);
        g.dot(
          0.44 + 0.18 * p,
          0.42 + (target - 0.42) * p,
          1.5,
          envelope((phase - 0.45) / 0.55) * 0.95,
          7,
          cheap ? 2 : 1,
        );
      }
    }

    g.label("cost", 0.03, 0.9, 0.42, 6.2, 2);
    g.bar(0.1, 0.875, 0.17, 0.022, 0.17, 0.45, 2);
    g.label("−17.0%", 0.28, 0.893, 0.65, 6.2, 2);
    g.label("quality", 0.42, 0.9, 0.42, 6.2, 0);
    g.bar(0.49, 0.875, 0.17, 0.022, 0.969, 0.45, 0);
    g.label("96.9%", 0.67, 0.893, 0.65, 6.2, 0);
    g.label("20.9 ms", 0.78, 0.893, 0.38, 6.2, 1);
  },

  /* Docker terminal agent: a PTY session typing its way to a green suite. */
  terminal: (t, g) => {
    g.panel(0.03, 0.14, 0.94, 0.74, 0.3, 2);
    g.line(0.03, 0.26, 0.97, 0.26, 0.18, 1, undefined, 2);
    [0.06, 0.08, 0.1].forEach((x, i) => g.dot(x, 0.2, 1.4, 0.7, 0, i));
    g.label("docker · node-pty · seccomp", 0.13, 0.215, 0.45, 6.2, 2);

    const lines = [
      { text: "$ npx tsx run.ts --task add-tests", tone: 0 },
      { text: "sandbox: cap-drop=ALL · no net", tone: 2 },
      { text: "? allow network [y/N]  y", tone: 2 },
      { text: "✓ vitest — 10 passed", tone: 1 },
    ];
    const loop = mod(t, 9.6);
    lines.forEach((line, i) => {
      const start = 0.5 + i * 1.9;
      if (loop < start) return;
      const p = clamp01((loop - start) / 0.85);
      const shown = line.text.slice(0, Math.ceil(line.text.length * p));
      const done = p >= 1;
      const caret = !done && mod(t, 0.8) < 0.45 ? "▌" : "";
      g.label(`${shown}${caret}`, 0.065, 0.36 + i * 0.105, done ? 0.68 : 0.95, 6.8, line.tone);
    });

    const solved = clamp01((loop - 0.5) / 8.2);
    g.label("tasks", 0.065, 0.845, 0.42, 6.2, 0);
    g.bar(0.11, 0.818, 0.42, 0.022, solved * 0.9, 0.55, 1);
    g.label(`${Math.min(9, Math.round(solved * 9))}/10`, 0.55, 0.838, 0.6, 6.2, 1);
    g.labelRight("7.9 steps · $0.006", 0.965, 0.838, 0.38, 6.2, 2);
  },

  /* ApexTrader: live candles on the left, the parsed voice order on the right. */
  trading: (t, g) => {
    [0.3, 0.46, 0.62].forEach((y) => g.line(0.04, y, 0.6, y, 0.1, 1, undefined, 0));

    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const x = 0.05 + i * 0.055;
      const drift = Math.sin(i * 0.55 + t * 0.45) * 0.05;
      const open = 0.46 + drift + Math.sin(i * 1.7) * 0.025;
      const close = open + Math.sin(i * 0.9 + t * 0.35) * 0.04;
      const high = Math.min(open, close) - 0.045;
      const low = Math.max(open, close) + 0.045;
      const tone = close < open ? 1 : 2;
      g.line(x + 0.012, high, x + 0.012, low, 0.3, 1, undefined, tone);
      g.rect(x, Math.min(open, close), 0.024, Math.max(0.012, Math.abs(close - open)), {
        fill: close < open ? 0.55 : 0.4,
        r: 1,
        tone,
      });
    }

    const trail: [number, number][] = [];
    for (let i = 0; i < count; i += 1) {
      const x = 0.062 + i * 0.055;
      const y = 0.46 + Math.sin(i * 0.55 + t * 0.45) * 0.05 + Math.sin(i * 0.9 + t * 0.35) * 0.02;
      trail.push([x, y]);
    }
    g.path(trail, 0.6, 1.3, undefined, 7, 1);
    const last = trail[trail.length - 1];
    if (last) g.dot(last[0], last[1], 2, 0.95, 9, 1);

    g.label("SOL/USD · live", 0.04, 0.2, 0.45, 6.2, 0);
    g.label("alpaca ws", 0.04, 0.86, 0.32, 6, 2);

    g.panel(0.64, 0.14, 0.33, 0.42, 0.32, 2);
    g.label("voice intent", 0.66, 0.215, 0.45, 6.2, 2);
    g.label("BUY SOL/USD", 0.66, 0.29, 0.9, 7, 2);
    g.label("12.5 · market", 0.66, 0.37, 0.6, 6.6, 1);
    g.check(0.7, 0.46, 0.06, clamp01(mod(t, 3) / 1.2), 0.85, 2);
    g.label("order filled", 0.75, 0.475, 0.5, 6.2, 1);

    const bars = 14;
    for (let i = 0; i < bars; i += 1) {
      const h = (0.25 + Math.abs(Math.sin(t * 1.6 + i * 0.7)) * 0.75) * 0.1;
      g.rect(0.66 + i * 0.021, 0.7 - h, 0.01, h * 2, { fill: 0.18 + h * 3.2, r: 1, tone: i % 2 });
    }
    g.label("deepgram → groq", 0.66, 0.79, 0.35, 6, 1);
    g.label("reconciled · sepolia", 0.66, 0.86, 0.32, 6, 2);
  },

  /* Plinko: one wager drops through the odds board and lands in a single payout
     bucket, the way a finished match commits one whole settlement transaction. */
  settlement: (t, g) => {
    const rows = 7;
    const step = 0.62 / rows;
    const top = 0.32;
    const rowGap = 0.058;
    const bucketY = 0.78;
    const drop = 1.85;
    const cycle = 2.9;
    const loop = mod(t, cycle);
    const round = Math.floor(t / cycle);

    // Deterministic per round, so the ball's path looks random but never repeats
    // a frame-to-frame jitter or restarts mid-drop.
    const flip = (index: number, row: number) => {
      const value = Math.sin((index + 1) * 12.9898 + row * 78.233) * 43758.5453;
      return value - Math.floor(value) > 0.5;
    };

    const points: [number, number][] = [[0.5, 0.2]];
    let run = 0;
    for (let i = 0; i < rows; i += 1) {
      if (flip(round, i)) run += 1;
      points.push([0.5 + (run - (i + 1) / 2) * step, top + i * rowGap]);
    }
    const finalX = points[points.length - 1]?.[0] ?? 0.5;
    points.push([finalX, bucketY]);
    const bucket = Math.round((finalX - 0.19) / step);

    const travel = clamp01(loop / drop) * (points.length - 1);
    const seg = Math.min(points.length - 2, Math.floor(travel));
    const frac = clamp01(travel - seg);
    const from = points[seg] ?? [0.5, 0.2];
    const to = points[seg + 1] ?? from;
    const bx = from[0] + (to[0] - from[0]) * easeInOut(frac);
    const by = from[1] + (to[1] - from[1]) * Math.pow(frac, 1.3);
    const settled = loop > drop + 0.1;
    const fade = clamp01((cycle - loop) / 0.22);

    // Board rails, then the pegs the ball deflects off.
    g.line(0.5, 0.19, 0.19, top + (rows - 1) * rowGap, 0.12, 1, undefined, 2);
    g.line(0.5, 0.19, 0.81, top + (rows - 1) * rowGap, 0.12, 1, undefined, 2);
    for (let i = 0; i < rows; i += 1) {
      for (let j = 0; j <= i; j += 1) {
        const px = 0.5 + (j - i / 2) * step;
        const py = top + i * rowGap;
        const near = Math.hypot(bx - px, by - py) < 0.05;
        g.dot(px, py, near ? 1.5 : 1.1, near ? 0.85 : 0.4, near ? 5 : 0, 0);
      }
    }

    // The path already taken, drawn like a faint ledger line.
    const trail: [number, number][] = [...points.slice(0, seg + 1), [bx, by]];
    if (trail.length > 1) g.path(trail, 0.22, 1, [2, 3], 0, 2);

    // Payout ladder. The bucket that takes the ball is the only one lit.
    const ladder = ["5×", "2×", "0.5×", "0.2×", "0.2×", "0.5×", "2×", "5×"];
    ladder.forEach((label, i) => {
      const cx = 0.19 + i * step;
      const hit = settled && i === bucket;
      g.rect(cx - step * 0.44, bucketY, step * 0.88, 0.105, {
        stroke: hit ? 0.55 : 0.15,
        fill: hit ? 0.09 : 0.02,
        r: 2,
        tone: hit ? 1 : 0,
      });
      g.label(label, cx - step * 0.28, bucketY + 0.068, hit ? 0.95 : 0.3, 5.4, hit ? 1 : 0);
    });

    // The ball: a white chip with a soft signal-coloured halo.
    g.dot(bx, by, 4.2, 0.12 * fade, 0, 1);
    g.dot(bx, by, 2.4, 0.95 * fade, 9, 0);

    if (settled) {
      const flash = clamp01((loop - drop - 0.1) / 0.5);
      g.check(0.08, 0.9, 0.05, flash, 0.75, 1);
      g.label("settled · one commit", 0.118, 0.915, 0.2 + 0.55 * flash, 6, 1);
    }

    g.label("wager in", 0.05, 0.165, 0.4, 6.2, 2);
    g.labelRight("payout ladder", 0.95, 0.165, 0.4, 6.2, 1);
    g.label("prisma tx · acid", 0.05, 0.965, 0.28, 6, 2);
  },

  /* Classroom behaviour detection: boxes, classes and a tracking lock. */
  vision: (t, g) => {
    const subjects = [
      { x: 0.18, label: "raise", phase: 0, conf: "0.87" },
      { x: 0.48, label: "read", phase: 1.6, conf: "0.82" },
      { x: 0.78, label: "write", phase: 3.1, conf: "0.79" },
    ];
    const locked = Math.floor(mod(t, 4.2) / 1.4);

    subjects.forEach((subject, i) => {
      const bob = Math.sin(t * 0.9 + subject.phase) * 0.012;
      g.dot(subject.x, 0.34 + bob, 3.4, 0.26, 0, 1);
      g.dot(subject.x, 0.56 + bob, 2.2, 0.16, 0, 1);
      g.rect(subject.x - 0.075, 0.24 + bob, 0.15, 0.42, { stroke: 0.18, r: 3, tone: 1 });
      if (i === locked) {
        g.ticks(subject.x - 0.075, 0.24 + bob, 0.15, 0.42, 0.7, 0.022, 2);
        g.label(`${subject.label} ${subject.conf}`, subject.x - 0.075, 0.215 + bob, 0.85, 6.2, 2);
      } else {
        g.label(subject.label, subject.x - 0.06, 0.5 + bob, 0.4, 6, 1);
      }
    });

    const sweep = mod(t * 0.35, 1);
    g.rect(sweep - 0.004, 0.2, 0.008, 0.5, { fill: 0.18, tone: 1 });

    g.label("yolo11s · 640 px · batch 16", 0.05, 0.86, 0.38, 6, 1);
    g.label("mAP@0.5", 0.05, 0.94, 0.38, 6, 0);
    g.bar(0.15, 0.925, 0.18, 0.02, 0.695, 0.55, 0);
    g.label("69.50%", 0.35, 0.94, 0.6, 6.2, 0);
  },

  /* LIAR classifier: tokens in, a calibrated verdict out. */
  text: (t, g) => {
    const rows = [0.24, 0.36, 0.48, 0.6, 0.72];
    const attention = Math.floor(mod(t * 0.8, rows.length));
    rows.forEach((y, i) => {
      const width = 0.18 + ((i * 5) % 4) * 0.05;
      g.rect(0.04, y, width, 0.05, {
        fill: i === attention ? 0.22 : 0.06,
        stroke: i === attention ? 0.45 : 0.1,
        r: 2,
        tone: i === attention ? 1 : 0,
      });
      if (i === attention) {
        g.label("attn", 0.05, y + 0.036, 0.6, 5.8, 1);
      }
    });

    g.line(0.3, 0.48, 0.4, 0.48, 0.22, 1, [2, 3], 0);
    g.rect(0.4, 0.35, 0.18, 0.26, { stroke: 0.36, fill: 0.08, r: 4, tone: 0 });
    g.label("bert", 0.43, 0.46, 0.78, 6.6, 0);
    g.label("12 layers", 0.43, 0.54, 0.4, 5.8, 0);

    g.line(0.6, 0.48, 0.68, 0.48, 0.22, 1, [2, 3], 1);

    const fake = Math.sin(t * 0.55) > -0.25;
    const confidence = fake ? 0.88 : 0.71;
    const tone = fake ? 1 : 2;
    g.panel(0.68, 0.2, 0.29, 0.56, 0.4, tone);
    g.label(fake ? "FAKE" : "REAL", 0.71, 0.36, 0.95, 9, tone);
    g.label(`${fake ? "0.88" : "0.71"} conf`, 0.71, 0.46, 0.5, 6.2, tone);
    g.bar(0.71, 0.52, 0.23, 0.026, confidence, 0.6, tone);
    g.label("LIAR · 10k claims", 0.71, 0.68, 0.38, 5.8, tone);

    for (let i = 0; i < 5; i += 1) {
      const p = mod(t * 0.3 + i / 5, 1);
      g.dot(0.3 + 0.1 * p, 0.48, 1.1, envelope(p) * 0.7, 0, tone);
    }
  },

  /* AstraLock: beam acquisition and the EKF holding the link through a gap. */
  orbit: (t, g) => {
    const cx = 0.32;
    const cy = 0.5;
    const rx = 0.24;
    const ry = 0.32;

    g.ellipse(cx, cy, rx, ry, 0.24, 1, [3, 4], 1);
    g.dot(cx, cy, 2.4, 0.6, 0, 0);
    g.label("target", cx - 0.05, cy + 0.12, 0.38, 5.8, 1);

    const angle = t * 0.7;
    const sx = cx + Math.cos(angle) * rx;
    const sy = cy + Math.sin(angle) * ry;

    const predicted = t * 0.7 + 0.5;
    const px = cx + Math.cos(predicted) * rx;
    const py = cy + Math.sin(predicted) * ry;
    g.line(sx, sy, px, py, 0.34, 1, [2, 3], 1);
    g.dot(px, py, 1.2, 0.5, 0, 1);

    // Ground station and the optical beam, strongest on approach.
    const stationX = 0.76;
    const stationY = 0.62;
    const range = Math.hypot(sx - stationX, sy - stationY);
    const strength = clamp01(1.2 - range);
    const beam: [number, number][] = [
      [sx, sy],
      [stationX - 0.05, stationY + 0.03],
      [stationX + 0.05, stationY + 0.03],
    ];
    g.shape(beam, { fill: strength * 0.26, stroke: strength * 0.4, tone: 2 });
    g.dot(sx, sy, 2.5, 0.95, 10, 2);

    g.ellipse(stationX, stationY, 0.07, 0.09, 0.4, 1, undefined, 2);
    g.line(stationX - 0.09, stationY, stationX + 0.09, stationY, 0.3, 1, undefined, 2);
    g.line(stationX, stationY - 0.12, stationX, stationY + 0.12, 0.3, 1, undefined, 2);
    g.dot(stationX, stationY, 1.5, 0.7, 0, 2);

    const locked = strength > 0.45;
    const lockTone = locked ? 2 : 1;
    g.rect(0.66, 0.18, 0.2, 0.09, {
      stroke: locked ? 0.5 : 0.18,
      fill: locked ? 0.1 : 0.02,
      r: 2,
      tone: lockTone,
    });
    g.label(locked ? "LOCK" : "ACQUIRE", 0.685, 0.245, locked ? 0.95 : 0.5, 6.4, lockTone);

    g.label("centroid → ekf → gimbal", 0.03, 0.9, 0.38, 6, 0);
    g.labelRight("120+ fps", 0.97, 0.9, 0.38, 6, 1);
    g.label("blackout", 0.5, 0.9, 0.3, 6, 2);
  },

  /* Hiring Desk: a candidate card moving through the pipeline, with the
     assistant's proposal waiting for a human approval before any write. */
  pipeline: (t, g) => {
    const names = ["new", "screen", "call", "onsite", "offer", "hired"];
    const colW = 0.94 / names.length;
    const top = 0.17;
    const boardH = 0.44;
    const cycle = 2.4;
    const stage = Math.floor(mod(t, cycle * (names.length - 1)) / cycle);

    g.panel(0.03, top, 0.94, boardH, 0.26, 0);
    names.forEach((name, i) => {
      const x = 0.03 + i * colW;
      if (i > 0) g.line(x, top, x, top + boardH, 0.12, 1, undefined, 0);
      g.label(name, x + 0.012, top - 0.035, i === stage ? 0.85 : 0.4, 5.8, i === stage ? 2 : 0);
    });

    const cards = [
      { col: 0, y: 0.47, label: "A. Rao" },
      { col: 1, y: 0.20, label: "M. Iyer" },
      { col: 2, y: 0.47, label: "S. Khan" },
      { col: 4, y: 0.20, label: "D. Bose" },
    ];
    cards.forEach((card) => {
      const x = 0.03 + card.col * colW + 0.014;
      g.rect(x, card.y, colW - 0.028, 0.10, { fill: 0.04, stroke: 0.18, r: 3, tone: 1 });
      g.label(card.label, x + 0.012, card.y + 0.043, 0.6, 5.4, 0);
      g.label("3 d", x + 0.012, card.y + 0.078, 0.28, 5, 1);
    });

    const progress = easeInOut(clamp01(mod(t, cycle) / 1.1));
    const cardX = 0.03 + (stage + progress) * colW + 0.014;
    g.rect(cardX, 0.33, colW - 0.028, 0.115, {
      fill: 0.14,
      stroke: 0.5,
      r: 3,
      tone: 2,
    });
    g.label("K. Verma", cardX + 0.012, 0.392, 0.92, 5.4, 0);
    g.label("moved", cardX + 0.012, 0.435, 0.5, 5, 2);

    g.line(0.06, 0.555, 0.94, 0.555, 0.1, 1, undefined, 0);
    for (let i = 0; i < names.length; i += 1) {
      const x = 0.06 + i * 0.176;
      const reached = i <= stage + 1;
      g.dot(x, 0.555, reached ? 1.6 : 1.1, reached ? 0.8 : 0.25, reached ? 5 : 0, 2);
    }

    g.panel(0.03, 0.68, 0.94, 0.22, 0.22, 0);
    g.label("assistant proposes", 0.05, 0.735, 0.4, 5.6, 1);
    g.label("stage move", 0.05, 0.785, 0.8, 6.4, 1);
    g.label("pending action", 0.05, 0.85, 0.32, 5.4, 1);

    g.line(0.27, 0.79, 0.35, 0.79, 0.22, 1, [2, 3], 0);
    const approve = clamp01(mod(t, 4.8) / 1.6);
    g.label("human approval", 0.37, 0.775, 0.6, 6, 0);
    g.check(0.64, 0.79, 0.05, approve, 0.85, 2);
    g.label(approve > 0.98 ? "write · via=assistant" : "waiting", 0.68, 0.79, 0.5, 5.6, 2);
    g.label("audit log · every write", 0.37, 0.85, 0.3, 5.2, 0);
  },

  /* OutreachPilot: a target industry becomes scored companies, then a typed
     email, then a send and a tracked reply. */
  outreach: (t, g) => {
    g.panel(0.03, 0.2, 0.25, 0.26, 0.3, 0);
    g.label("industry", 0.05, 0.26, 0.42, 5.6, 0);
    g.label("fintech · Berlin", 0.05, 0.33, 0.85, 6.2, 2);
    g.label("ICP filter", 0.05, 0.405, 0.3, 5.2, 0);
    g.line(0.28, 0.33, 0.32, 0.33, 0.24, 1, [2, 3], 2);

    g.panel(0.32, 0.14, 0.35, 0.64, 0.3, 1);
    g.label("discovered · scored", 0.34, 0.2, 0.45, 5.6, 1);

    const list = [
      { name: "northwind", score: 0.86 },
      { name: "lumen pay", score: 0.74 },
      { name: "arc bank", score: 0.61 },
      { name: "tally co", score: 0.48 },
    ];
    const activeRow = Math.floor(mod(t * 0.7, list.length));
    list.forEach((row, i) => {
      const y = 0.25 + i * 0.115;
      const on = i === activeRow;
      g.rect(0.335, y, 0.32, 0.095, {
        fill: on ? 0.09 : 0.02,
        stroke: on ? 0.4 : 0.12,
        r: 2,
        tone: 1,
      });
      g.label(row.name, 0.345, y + 0.038, on ? 0.9 : 0.45, 5.6, 0);
      g.bar(0.345, y + 0.056, 0.16, 0.016, row.score, 0.55, 1);
      g.label(row.score.toFixed(2), 0.6, y + 0.072, on ? 0.6 : 0.26, 5, 1);
    });

    g.line(0.67, 0.33, 0.70, 0.33, 0.22, 1, [2, 3], 1);

    g.panel(0.70, 0.14, 0.27, 0.38, 0.32, 2);
    g.label("draft · grok", 0.72, 0.2, 0.45, 5.6, 2);
    const lines = ["hi maya,", "saw arc bank's", "new payout api..."];
    const loop = mod(t, 5.2);
    lines.forEach((line, i) => {
      const start = 0.4 + i * 0.9;
      if (loop < start) return;
      const p = clamp01((loop - start) / 0.8);
      const caret = p < 1 && mod(t, 0.8) < 0.45 ? "▌" : "";
      g.label(
        `${line.slice(0, Math.ceil(line.length * p))}${caret}`,
        0.72,
        0.275 + i * 0.065,
        p >= 1 ? 0.62 : 0.9,
        5.4,
        0,
      );
    });

    const sent = clamp01((loop - 4.2) / 0.7);
    g.check(0.72, 0.6, 0.045, sent, 0.85, 2);
    g.label("sent via gmail", 0.755, 0.61, sent > 0.5 ? 0.6 : 0.25, 5.6, 2);
    g.label("reply tracked", 0.755, 0.665, 0.3, 5.2, 1);

    g.label("industry → leads → email", 0.03, 0.9, 0.35, 5.8, 0);
    g.labelRight("spring boot · java 21", 0.97, 0.9, 0.3, 5.4, 1);
  },

  /* AdNexus: a query meets the database isolation wall, one tenant's rows
     return, and the latency comparison sits underneath. */
  ledger: (t, g) => {
    g.panel(0.03, 0.16, 0.27, 0.26, 0.3, 0);
    g.label("report", 0.05, 0.22, 0.42, 5.6, 0);
    g.label("30-day totals", 0.05, 0.29, 0.8, 6.2, 0);
    g.label("tenant 7 · analyst", 0.05, 0.365, 0.32, 5.2, 2);

    g.line(0.3, 0.27, 0.35, 0.27, 0.2, 1, [2, 3], 0);

    g.rect(0.35, 0.13, 0.018, 0.32, { fill: 0.13, tone: 1 });
    g.label("RLS", 0.344, 0.12, 0.5, 5.4, 1);

    g.panel(0.39, 0.16, 0.28, 0.26, 0.32, 2);
    g.label("rows · tenant 7", 0.41, 0.22, 0.42, 5.4, 2);
    const reveal = mod(t, 3.4) / 1.2;
    for (let i = 0; i < 3; i += 1) {
      const on = clamp01(reveal - i * 0.25);
      const y = 0.26 + i * 0.048;
      g.rect(0.405, y, 0.24, 0.034, { fill: 0.03 + on * 0.1, r: 2, tone: 2 });
      g.rect(0.415, y + 0.011, (0.09 + i * 0.04) * (0.4 + on * 0.6), 0.012, {
        fill: 0.26 + on * 0.3,
        r: 1,
        tone: 2,
      });
    }

    g.panel(0.70, 0.16, 0.27, 0.26, 0.2, 1);
    g.label("rows · other tenant", 0.72, 0.22, 0.35, 5.4, 1);
    g.label("0", 0.72, 0.33, 0.8, 9, 1);
    g.label("filtered in the database", 0.72, 0.39, 0.3, 5, 1);

    g.label("fact query", 0.05, 0.62, 0.4, 5.6, 0);
    g.label("before", 0.05, 0.69, 0.32, 5, 1);
    g.bar(0.14, 0.672, 0.5, 0.024, 1, 0.6, 1);
    g.label("25.6 s", 0.655, 0.69, 0.5, 5.2, 1);
    g.label("after", 0.05, 0.76, 0.32, 5, 2);
    g.bar(0.14, 0.742, 0.5, 0.024, 0.026, 0.6, 2);
    g.label("0.67 s", 0.17, 0.782, 0.6, 5.2, 2);
    g.label("4–9 ms cached", 0.05, 0.86, 0.35, 5.2, 2);
    g.labelRight("shapley · in-process", 0.95, 0.86, 0.3, 5, 1);
  },
};

type Props = {
  variant: Effect;
  /** CSS height of the strip; omit it to let a class set the height. */
  height?: number;
  className?: string;
};

/**
 * One canvas per project, one idea per canvas. Each scene is drawn from the
 * accent and line tokens so the eleven animations still read as a set, and each
 * one illustrates what its own project actually does.
 */
export function ProjectEffect({ variant, height, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const painter = new Painter(ctx, TONES[variant]);
    const scene = scenes[variant];

    let raf = 0;
    let elapsed = reduced ? 4.2 : 0;
    let lastFrame = 0;
    let visible = true;

    const paint = (time: number) => {
      painter.clear();
      painter.backdrop();
      scene(time, painter);
    };

    let lastWidth = 0;
    let lastHeight = 0;
    let lastDpr = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const box = canvas.clientHeight;
      if (!width || !box) return;
      if (width === lastWidth && box === lastHeight && dpr === lastDpr) return;
      lastWidth = width;
      lastHeight = box;
      lastDpr = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(box * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      painter.resize(width, box);
      painter.update(dpr);
      paint(elapsed);
    };

    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      if (document.hidden || !visible) {
        lastFrame = now;
        return;
      }
      const delta = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
      lastFrame = now;
      elapsed += delta;
      paint(elapsed);
    };

    const start = () => {
      if (reduced || raf) return;
      lastFrame = 0;
      raf = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!raf) return;
      window.cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "120px" },
    );
    intersection.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const themeObserver = new MutationObserver(() => {
      painter.update(Math.min(window.devicePixelRatio || 1, 2));
      paint(elapsed);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    if (!reduced) start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return (
    <div className={`effect-frame ${className}`} style={height ? { height } : undefined}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="effect-tag">{CAPTIONS[variant]}</span>
    </div>
  );
}
