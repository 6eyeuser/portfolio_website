"use client";

import { useEffect, useState } from "react";

type Box = { x: number; y: number; w: number; h: number; label: string; labelTop: string };

/**
 * Opens the site with one short computer-vision pass: the hero lines get
 * bounding boxes, a confidence label and a scan line, then it fades out for
 * good. Purely decorative, skipped entirely under reduced motion.
 */
export function CvDetect() {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hide = 0;

    const start = window.setTimeout(() => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>("[data-detect]"),
      ).slice(0, 4);
      if (targets.length === 0) return;

      setBoxes(
        targets.map((element, index) => {
          const rect = element.getBoundingClientRect();
          // Label sits above the box unless there is no room at the top.
          const labelTop = rect.top > 34 ? "-17px" : "100%";
          return {
            x: Math.round(rect.left + window.scrollX - 4),
            y: Math.round(rect.top + window.scrollY - 4),
            w: Math.round(rect.width + 8),
            h: Math.round(rect.height + 8),
            label: `${String(index).padStart(2, "0")} text ${(0.98 - index * 0.03).toFixed(2)}`,
            labelTop,
          };
        }),
      );
    }, 220);

    hide = window.setTimeout(() => setDone(true), 2800);

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(hide);
    };
  }, []);

  if (boxes.length === 0) return null;

  return (
    <div aria-hidden="true" className={`detect-overlay${done ? " is-done" : ""}`}>
      <span className="detect-scan" style={{ top: "12vh" }} />
      {boxes.map((box) => (
        <span
          key={box.label}
          className="detect-box"
          style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
        >
          <span className="detect-label" style={{ top: box.labelTop }}>
            {box.label}
          </span>
        </span>
      ))}
    </div>
  );
}
