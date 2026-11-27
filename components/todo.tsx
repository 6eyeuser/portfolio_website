export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 border border-dashed border-accent px-2 py-0.5 font-mono text-[0.6875rem] uppercase tracking-widest text-accent">
      <span aria-hidden="true">TODO</span>
      <span className="normal-case tracking-normal">{children}</span>
    </span>
  );
}
