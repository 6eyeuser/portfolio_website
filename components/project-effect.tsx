"use client";

import { useEffect, useRef } from "react";
import type { ProjectEffect as Effect } from "@/content/schema";

const CAPTIONS: Record<Effect, string> = {
  sql: "schema link → vote",
  router: "p(cheap ok)",
  terminal: "pty / sandbox",
  trading: "voice → order",
  settlement: "off-chain / on-chain",
  vision: "yolo11 · 640px",
  text: "bert · liar",
  orbit: "ekf · virtual lock",
};

type Props = {
  variant: Effect;
  /** CSS height of the strip. */
  height?: number;
  className?: string;
};

/**
 * One canvas per project, one small idea per canvas. Every scene is drawn from
 * the same accent + line tokens, so the eight animations still read as a set.
 */
export function ProjectEffect({ variant, height = 168, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let heightPx = 0;
    let accent = "#0f766e";
    let line = "#e6e6e2";
    let raf = 0;
    let t = 0;

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      accent = styles.getPropertyValue("--accent").trim() || accent;
      line = styles.getPropertyValue("--line").trim() || line;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      heightPx = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(heightPx * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
    };

    const seg = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
      ctx.strokeStyle = accent;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * heightPx);
      ctx.lineTo(x2 * width, y2 * heightPx);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const box = (
      x: number,
      y: number,
      w: number,
      h: number,
      alpha: number,
      fill = true,
    ) => {
      ctx.fillStyle = fill ? accent : "transparent";
      ctx.strokeStyle = accent;
      ctx.globalAlpha = alpha;
      if (fill) {
        ctx.fillRect(x * width, y * heightPx, w * width, h * heightPx);
      } else {
        ctx.lineWidth = 1;
        ctx.strokeRect(x * width, y * heightPx, w * width, h * heightPx);
      }
      ctx.globalAlpha = 1;
    };

    const note = (text: string, x: number, y: number, alpha = 0.55) => {
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha;
      ctx.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(text, x * width, y * heightPx);
      ctx.globalAlpha = 1;
    };

    const dot = (x: number, y: number, r: number, alpha: number) => {
      ctx.fillStyle = accent;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x * width, y * heightPx, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    const scenes: Record<Effect, (time: number) => void> = {
      sql: (time) => {
        for (let c = 0; c < 3; c += 1) {
          for (let r = 0; r < 5; r += 1) {
            box(0.06 + c * 0.085, 0.2 + r * 0.12, 0.055, 0.035, 0.16 + c * 0.05);
          }
        }
        box(0.4, 0.16, 0.13, 0.68, 0.35, false);
        note("SELECT", 0.415, 0.13, 0.7);

        for (let i = 0; i < 5; i += 1) {
          const p = (time * 0.22 + i * 0.19) % 1;
          dot(0.3 + p * 0.1, 0.3 + (i % 5) * 0.1, 1.8, 0.35 + p * 0.4);
        }

        const scan = (time * 0.35) % 1;
        seg(0.405, 0.2 + scan * 0.6, 0.525, 0.2 + scan * 0.6, 0.5);

        for (let r = 0; r < 3; r += 1) {
          const glow = 0.18 + Math.abs(Math.sin(time * 0.8 + r)) * 0.45;
          box(0.64, 0.3 + r * 0.16, 0.28, 0.06, glow);
        }
        note("vote 4/5", 0.64, 0.24, 0.7);
      },

      router: (time) => {
        seg(0.1, 0.5, 0.42, 0.5, 0.35);
        seg(0.42, 0.5, 0.8, 0.28, 0.35);
        seg(0.42, 0.5, 0.8, 0.72, 0.35);
        dot(0.1, 0.5, 3, 0.7);
        dot(0.42, 0.5, 3.5, 0.8);
        box(0.76, 0.22, 0.09, 0.05, 0.22);
        box(0.76, 0.66, 0.09, 0.05, 0.22);
        note("cheap", 0.86, 0.255, 0.6);
        note("strong", 0.86, 0.695, 0.6);

        for (let i = 0; i < 3; i += 1) {
          const p = (time * 0.3 + i * 0.33) % 1;
          if (p < 0.5) {
            dot(0.1 + (0.42 - 0.1) * (p * 2), 0.5, 1.8, 0.8);
          } else {
            const q = (p - 0.5) * 2;
            const targetY = i % 2 === 0 ? 0.28 : 0.72;
            dot(0.42 + (0.8 - 0.42) * q, 0.5 + (targetY - 0.5) * q, 1.8, 0.8);
          }
        }

        note("τ 0.737", 0.36, 0.42, 0.55);
        box(0.395, 0.46, 0.05, 0.02, 0.5);
      },

      terminal: (time) => {
        box(0.05, 0.12, 0.9, 0.76, 0.28, false);
        const lines = [
          "$ npx tsx run.ts",
          "sandbox: cap-drop=ALL",
          "? continue [y/N]  y",
          "tests exit 0",
        ];
        const active = Math.floor((time * 0.7) % (lines.length + 1));
        for (let i = 0; i < Math.min(active, lines.length); i += 1) {
          const line = lines[i];
          if (line) note(line, 0.09, 0.26 + i * 0.15, 0.62);
        }
        const current = active < lines.length ? lines[active] : undefined;
        if (current) {
          const text = current.slice(0, Math.floor((time * 24) % 26));
          note(`${text}▌`, 0.09, 0.26 + active * 0.15, 0.85);
        }
        const idle = 0.5 + Math.sin(time * 2.2) * 0.4;
        dot(0.87, 0.16, 1.6, idle);
        note("9/10", 0.78, 0.87, 0.5);
      },

      trading: (time) => {
        seg(0.05, 0.62, 0.95, 0.62, 0.15);
        const mids: number[] = [];
        for (let i = 0; i < 13; i += 1) {
          const wave = Math.sin(i * 0.6 + time * 0.6) * 0.07;
          const open = 0.55 + wave;
          const close = 0.55 + wave + Math.sin(i * 2.1) * 0.05;
          const high = Math.min(open, close) - 0.06;
          const low = Math.max(open, close) + 0.06;
          const x = 0.07 + i * 0.07;
          seg(x + 0.015, high, x + 0.015, low, 0.28);
          const top = Math.min(open, close);
          const bodyHeight = Math.max(0.02, Math.abs(close - open));
          box(x, top, 0.03, bodyHeight, 0.35 + (i % 3) * 0.12);
          mids.push((open + close) / 2);
        }
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1;
        ctx.beginPath();
        mids.forEach((value, index) => {
          const x = (0.085 + index * 0.07) * width;
          const y = value * heightPx;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.globalAlpha = 1;
        note("SOL/USD", 0.07, 0.13, 0.6);
        note("voice intent", 0.66, 0.13, 0.4);
      },

      settlement: (time) => {
        box(0.05, 0.18, 0.34, 0.64, 0.3, false);
        box(0.61, 0.18, 0.34, 0.64, 0.3, false);
        note("off-chain", 0.07, 0.15, 0.6);
        note("sepolia", 0.63, 0.15, 0.6);
        for (let i = 0; i < 3; i += 1) {
          const y = 0.3 + i * 0.16;
          box(0.08, y, 0.19, 0.03, 0.18);
          box(0.64, y, 0.19, 0.03, 0.18);
          const settled = Math.sin(time * 0.9 + i) > 0.1;
          seg(0.4, y + 0.015, 0.6, y + 0.015, settled ? 0.5 : 0.14);
          if (settled) {
            note("✓", 0.58, y + 0.05, 0.8);
          }
        }
        note("prisma tx", 0.24, 0.9, 0.45);
      },

      vision: (time) => {
        const subjects = [
          { x: 0.2, label: "raise", phase: 0 },
          { x: 0.48, label: "read", phase: 1.4 },
          { x: 0.76, label: "write", phase: 2.8 },
        ];
        for (const subject of subjects) {
          const bob = Math.sin(time * 0.9 + subject.phase) * 0.02;
          dot(subject.x, 0.36 + bob, 5, 0.28);
          box(subject.x - 0.055, 0.44 + bob, 0.11, 0.26, 0.2, false);
          box(subject.x - 0.075, 0.26 + bob, 0.15, 0.5, 0.55, false);
          note(subject.label, subject.x - 0.075, 0.24 + bob, 0.7);
        }
        const sweep = (time * 0.4) % 1;
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.12;
        ctx.fillRect(sweep * width, 0, 1, heightPx);
        ctx.globalAlpha = 1;
        note("mAP@0.5 69.5%", 0.05, 0.92, 0.5);
      },

      text: (time) => {
        for (let i = 0; i < 6; i += 1) {
          const w = 0.34 + ((i * 7) % 5) * 0.055;
          box(0.06, 0.24 + i * 0.1, w, 0.028, 0.14 + (i % 2) * 0.08);
        }
        const sweep = (time * 0.35) % 1;
        box(0.06, 0.22, 0.02, 0.58, 0.35);
        box(0.06 + sweep * 0.32, 0.22, 0.012, 0.58, 0.25);
        box(0.58, 0.3, 0.36, 0.4, 0.3, false);
        const fake = Math.sin(time * 0.7) > -0.2;
        note(fake ? "FAKE" : "REAL", 0.62, 0.44, 0.75);
        note(fake ? "0.88 conf" : "0.71 conf", 0.62, 0.56, 0.5);
        note("LIAR", 0.62, 0.24, 0.4);
      },

      orbit: (time) => {
        ctx.strokeStyle = line;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0.42 * width, 0.52 * heightPx, 0.28 * width, 0.26 * heightPx, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        const angle = time * 0.7;
        const px = 0.42 + Math.cos(angle) * 0.28;
        const py = 0.52 + Math.sin(angle) * 0.26;
        dot(px, py, 2.4, 0.85);

        const locked = Math.sin(time * 0.5) > -0.3;
        const cx = 0.76;
        const cy = 0.5;
        seg(cx - 0.04, cy, cx + 0.04, cy, 0.45);
        seg(cx, cy - 0.1, cx, cy + 0.1, 0.45);
        box(cx - 0.045, cy - 0.11, 0.09, 0.22, locked ? 0.5 : 0.2, false);
        if (locked) {
          seg(px, py, cx, cy, 0.2);
          note("LOCK", 0.72, 0.32, 0.7);
        } else {
          ctx.setLineDash([3, 4]);
          seg(px, py, cx, cy, 0.25);
          ctx.setLineDash([]);
          note("PREDICT", 0.7, 0.32, 0.5);
        }
        note("120+ fps", 0.06, 0.92, 0.45);
      },
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, heightPx);
      scenes[variant](time);
    };

    resize();
    render(0);

    if (reduced) {
      return;
    }

    const frame = () => {
      if (!document.hidden) {
        t += 0.016;
        render(t);
      }
      raf = window.requestAnimationFrame(frame);
    };
    raf = window.requestAnimationFrame(frame);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        render(t);
      }, 150);
    };

    const observer = new MutationObserver(readColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [variant]);

  return (
    <div className={`effect-frame ${className}`} style={{ height }}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="effect-tag">{CAPTIONS[variant]}</span>
    </div>
  );
}
