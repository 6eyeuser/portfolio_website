import Link from "next/link";
import type { TimelineEntry } from "@/content/profile";

/**
 * The experience section from the reference: a hairline rail, square nodes,
 * mono role labels, an ongoing marker and a bordered certificate action.
 */
export function ExperienceTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="mt-12 border-l border-line pl-8 sm:pl-10">
      {entries.map((entry) => (
        <li key={entry.org} className="relative pb-12 last:pb-0" data-reveal>
          <span
            aria-hidden="true"
            className={`absolute left-[-2.05rem] top-1.5 size-2.5 -translate-x-1/2 sm:left-[-2.55rem] ${
              entry.ongoing ? "bg-accent" : "bg-muted/60"
            }`}
          />

          <h3 className="text-xl font-semibold tracking-tight">{entry.org}</h3>

          <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-widest text-muted">
            {entry.role}
            {entry.ongoing ? (
              <span className="inline-flex items-center gap-1.5 border border-line px-1.5 py-0.5 text-[0.625rem] text-accent">
                <span aria-hidden="true" className="size-1 bg-accent" />
                Ongoing
              </span>
            ) : (
              <span className="text-[0.625rem] normal-case tracking-normal">{entry.period}</span>
            )}
          </p>

          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">{entry.summary}</p>

          {entry.href ? (
            <Link
              href={entry.href}
              className="mt-6 inline-flex items-center border border-accent/60 px-3 py-2 font-mono text-[0.625rem] uppercase tracking-widest text-accent transition-colors duration-200 hover:bg-accent hover:text-page"
            >
              {entry.hrefLabel ?? "View certificate"}
            </Link>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
