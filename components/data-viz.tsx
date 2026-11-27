/**
 * A hairline bar figure for case studies. Same data as a table, but the
 * comparison is visible at a glance and it prints as plain black bars.
 */

export type BarDatum = {
  label: string;
  value: number;
  /** Pre-formatted value shown at the right; defaults to value + unit. */
  display?: string;
  note?: string;
};

export function BarFigure({
  caption,
  rows,
  unit = "%",
  max,
  className = "",
}: {
  caption: string;
  rows: BarDatum[];
  unit?: string;
  max?: number;
  className?: string;
}) {
  const ceiling = Math.max(max ?? 0, ...rows.map((row) => Math.abs(row.value)), 1);

  return (
    <figure className={`my-8 max-w-[68ch] border border-line p-5 ${className}`}>
      <figcaption className="mono-label">{caption}</figcaption>
      <ul className="mt-5 space-y-4">
        {rows.map((row) => (
          <li key={row.label}>
            <div className="flex items-baseline justify-between gap-4 font-mono text-[0.6875rem]">
              <span className="min-w-0 text-muted">{row.label}</span>
              <span className="shrink-0 tabular-nums text-ink">
                {row.display ?? `${row.value}${unit}`}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-full bg-line/60"
            >
              <div
                className="h-full bg-accent"
                style={{ width: `${Math.min(100, (Math.abs(row.value) / ceiling) * 100)}%` }}
              />
            </div>
            {row.note ? (
              <p className="mt-1.5 text-[0.6875rem] leading-snug text-muted">{row.note}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </figure>
  );
}
