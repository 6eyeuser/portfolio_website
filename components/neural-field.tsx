"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };

/**
 * A slow, low-contrast node graph: the "agentic" ambient layer. Nodes drift,
 * nearby edges fade in, and a single pulse walks the graph. It never takes
 * pointer events, caps device pixel ratio and stops while the tab is hidden.
 */
export function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let t = 0;

    const colors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        accent: styles.getPropertyValue("--accent").trim() || "#0f766e",
        line: styles.getPropertyValue("--line").trim() || "#e6e6e2",
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(42, Math.max(14, Math.round(width / 36)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.1 + 0.5,
      }));
    };

    const draw = () => {
      const { accent, line } = colors();
      const reach = Math.min(180, Math.max(120, width / 8));
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          if (!a || !b) continue;
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > reach) continue;
          ctx.strokeStyle = line;
          ctx.globalAlpha = (1 - distance / reach) * 0.85;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const node of nodes) {
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.32;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // One pulse travelling the graph, so the field reads as activity.
      if (nodes.length > 2) {
        const step = Math.floor((t * 26) % (nodes.length - 1));
        const a = nodes[step];
        const b = nodes[step + 1];
        if (a && b) {
          const phase = (t * 0.9) % 1;
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.arc(a.x + (b.x - a.x) * phase, a.y + (b.y - a.y) * phase, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    const frame = () => {
      if (!document.hidden) {
        t += 0.016;
        if (!reduced.matches) {
          for (const node of nodes) {
            node.x += node.vx;
            node.y += node.vy;
            if (node.x < 0 || node.x > width) node.vx *= -1;
            if (node.y < 0 || node.y > height) node.vy *= -1;
          }
        }
        draw();
      }
      raf = window.requestAnimationFrame(frame);
    };

    resize();
    draw();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        draw();
      }, 160);
    };

    window.addEventListener("resize", onResize);
    raf = window.requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="neural-layer" />
  );
}
