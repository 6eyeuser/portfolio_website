"use client";

import { useMemo, useState } from "react";
import { ProjectRow } from "@/components/project-row";
import type { ProjectFrontmatter, ProjectTag } from "@/content/schema";

const allTags: ProjectTag[] = [
  "AI",
  "Backend",
  "Full-stack",
  "Web3",
  "Research",
  "Computer Vision",
];

export function ProjectFilter({ projects }: { projects: ProjectFrontmatter[] }) {
  const [active, setActive] = useState<ProjectTag | "All">("All");

  const availableTags = useMemo(
    () => allTags.filter((tag) => projects.some((project) => project.tags.includes(tag))),
    [projects],
  );

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(active)),
    [projects, active],
  );

  const options: (ProjectTag | "All")[] = ["All", ...availableTags];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tag">
        {options.map((option) => {
          const isActive = option === active;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(option)}
              className={`border px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-widest transition-colors duration-200 ${
                isActive
                  ? "border-accent text-accent"
                  : "border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {option}
            </button>
          );
        })}
        <span className="ml-auto font-mono text-[0.6875rem] uppercase tracking-widest text-muted">
          {visible.length} of {projects.length}
        </span>
      </div>

      <div className="mt-8 space-y-3">
        {visible.length === 0 ? (
          <p className="border border-line p-5 text-sm text-muted sm:p-6">
            No projects with that tag.
          </p>
        ) : (
          visible.map((project) => <ProjectRow key={project.slug} project={project} />)
        )}
      </div>
    </div>
  );
}
