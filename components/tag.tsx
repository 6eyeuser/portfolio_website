export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-line px-2 py-0.5 font-mono text-[0.6875rem] uppercase tracking-widest text-muted">
      {children}
    </span>
  );
}
