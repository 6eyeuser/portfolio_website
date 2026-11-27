import Link from "next/link";
import { MetricRow } from "@/components/metric-tile";
import { ProjectEffect } from "@/components/project-effect";
import { Tag } from "@/components/tag";
import type { ProjectFrontmatter } from "@/content/schema";

export function FeaturedProject({
  project,
  index,
}: {
  project: ProjectFrontmatter;
  index: number;
}) {
  return (
    <article
      className="relative grid grid-cols-[minmax(0,34%)_minmax(0,1fr)] items-start gap-x-3 gap-y-5 border border-line p-4 transition-colors hover:border-accent/40 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-x-10 sm:p-6"
      data-reveal
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={project.title}
        className="effect-link relative z-10 block sm:row-span-3"
      >
        <ProjectEffect variant={project.effect} className="effect-featured" />
      </Link>

      <div className="min-w-0 sm:col-start-2 sm:row-start-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs tabular-nums text-muted">
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="min-w-0 flex-1 text-lg font-semibold tracking-tight sm:text-xl">
            <Link
              href={`/projects/${project.slug}`}
              className="link after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
            </Link>
          </h3>
        </div>

        <p className="mt-3 max-w-2xl text-sm text-muted">{project.summary}</p>
      </div>

      <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-2">
        <MetricRow metrics={project.metrics} />
      </div>

      <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-1 sm:col-start-2 sm:row-start-3">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
        <Link
          href={`/projects/${project.slug}`}
          className="relative z-10 ml-auto font-mono text-xs text-accent hover:underline"
        >
          Case study →
        </Link>
      </div>
    </article>
  );
}
