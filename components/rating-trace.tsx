import type { RatingPoint } from "@/content/coding";

/**
 * A hairline rating trajectory. Drawn as plain SVG so it costs no client JS and
 * prints as black-on-white like the rest of the site.
 */
export function RatingTrace({
  points,
  label,
}: {
  points: RatingPoint[];
  label: string;
}) {
  const [first, ...rest] = points;
  const last = rest[rest.length - 1];

  if (!first || !last) return null;

  const width = 320;
  const height = 96;
  const pad = 8;

  const values = points.map((point) => point.rating);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 1);

  const x = (index: number) => pad + (index * (width - pad * 2)) / (points.length - 1);
  const y = (value: number) => height - pad - ((value - min) / span) * (height - pad * 2);

  const line = points.map((point, index) => `${x(index)},${y(point.rating)}`).join(" ");

  return (
    <figure className="border border-line p-5">
      <figcaption className="mono-label">{label}</figcaption>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Codeforces rating from ${first.rating} on ${first.at} to ${last.rating} on ${last.at}`}
        className="mt-5 h-24 w-full overflow-visible"
      >
        <line
          x1={pad}
          x2={width - pad}
          y1={height - pad}
          y2={height - pad}
          stroke="var(--line)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={line}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={1.5}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {points.map((point, index) => (
          <circle
            key={`${point.at}-${point.name}`}
            cx={x(index)}
            cy={y(point.rating)}
            r={2.5}
            fill="var(--bg)"
            stroke="var(--accent)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between font-mono text-[0.625rem] text-muted">
        <span>
          {first.at} · {first.rating}
        </span>
        <span>
          {last.at} · {last.rating}
        </span>
      </div>
    </figure>
  );
}
