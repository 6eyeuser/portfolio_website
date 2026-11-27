import Link from "next/link";
import { Tag } from "@/components/tag";
import type { ProjectFrontmatter } from "@/content/schema";

export function ProjectRow({ project }: { project: ProjectFrontmatter }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border border-line p-5 transition-colors duration-200 hover:border-accent/40 hover:bg-line/20 sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
            {project.featured ? (
              <span className="font-mono text-[0.6875rem] uppercase tracking-widest text-accent">
                featured
              </span>
            ) : null}
          </div>
          <p className="mt-2 text-sm text-muted">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:items-end sm:text-right">
          <span className="font-mono text-xs tabular-nums text-ink">
            {project.metrics[0]?.value}
          </span>
          <span className="max-w-[16rem] text-xs leading-snug text-muted">
            {project.metrics[0]?.label}
          </span>
          <span className="mt-1 font-mono text-xs text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Case study →
          </span>
        </div>
      </div>
    </Link>
  );
}
