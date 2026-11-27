export function Architecture({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-0 border border-line">
      {steps.map((step, index) => (
        <li
          key={step}
          className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0"
        >
          <span className="font-mono text-[0.6875rem] tabular-nums text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm">{step}</span>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="ml-auto font-mono text-xs text-accent">
              ↓
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
