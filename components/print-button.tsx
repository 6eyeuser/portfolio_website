"use client";

import { useEffect } from "react";

const actionClass =
  "no-print inline-flex items-center border border-line px-4 py-2 text-sm text-ink transition-colors duration-200 hover:border-accent hover:text-accent";

/**
 * When the original document exists (`file`), both the button and Ctrl/Cmd+P
 * hand off to that PDF instead of printing the generated page. The hand-off is a
 * real anchor rather than window.open, because popup blockers silently drop the
 * latter and the reader then prints the HTML version by mistake.
 */
export function PrintButton({
  label,
  originalLabel,
  file,
}: {
  label: string;
  originalLabel?: string;
  file?: string;
}) {
  useEffect(() => {
    if (!file) return;

    function onKeyDown(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "p") return;
      event.preventDefault();
      const tab = window.open(file, "_blank");
      if (!tab) window.location.assign(file as string);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [file]);

  if (file) {
    return (
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        className={actionClass}
        title="Opens the original PDF in a new tab so the browser prints that document"
      >
        {originalLabel ?? label}
      </a>
    );
  }

  return (
    <button type="button" onClick={() => window.print()} className={actionClass}>
      {label}
    </button>
  );
}
