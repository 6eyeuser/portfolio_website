"use client";

import { useEffect, useRef } from "react";

/**
 * A dot plus a wireframe ring that tilts in 3D with pointer velocity. The ring
 * expands and fills on links and buttons so the hover state is felt, not read.
 * Disabled for coarse pointers and reduced-motion users.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let vx = 0;
    let vy = 0;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let visible = false;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    const onMove = (event: PointerEvent) => {
      show();
      const nx = event.clientX;
      const ny = event.clientY;
      vx = nx - x;
      vy = ny - y;
      x = nx;
      y = ny;

      const target = event.target as Element | null;
      targetScale = target?.closest("a, button, [role='button'], summary, label") ? 1.85 : 1;
      ring.classList.toggle("is-active", targetScale > 1);

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      visible = false;
    };

    const frame = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      scale += (targetScale - scale) * 0.14;

      const tiltX = Math.max(-26, Math.min(26, vy * 1.5));
      const tiltY = Math.max(-26, Math.min(26, -vx * 1.5));

      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) perspective(240px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
      raf = window.requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" />
    </>
  );
}
