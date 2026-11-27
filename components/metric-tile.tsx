import type { Metric } from "@/content/schema";

export function MetricTile({ value, label }: Metric) {
  return (
    <div className="flex flex-col-reverse gap-1 border-t border-line pt-3">
      <dt className="text-xs leading-snug text-muted">{label}</dt>
      <dd className="font-mono text-xl tracking-tight tabular-nums">{value}</dd>
    </div>
  );
}

export function MetricRow({ metrics }: { metrics: Metric[] }) {
  return (
    <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {metrics.map((metric) => (
        <MetricTile key={metric.label} {...metric} />
      ))}
    </dl>
  );
}
