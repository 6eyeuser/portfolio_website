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
      className="grid gap-6 border-t border-line py-10 first:border-t-0 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-10"
      data-reveal
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={project.title}
        className="effect-link block"
      >
        <ProjectEffect variant={project.effect} height={168} />
      </Link>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs tabular-nums text-muted">
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-semibold tracking-tight">
            <Link href={`/projects/${project.slug}`} className="link">
              {project.title}
            </Link>
          </h3>
        </div>

        <p className="mt-3 max-w-2xl text-sm text-muted">{project.summary}</p>

        <div className="mt-6">
          <MetricRow metrics={project.metrics} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto font-mono text-xs text-accent hover:underline"
          >
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}
