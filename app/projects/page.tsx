import type { Metadata } from "next";
import { ProjectFilter } from "@/components/project-filter";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies with measured results: a local text-to-SQL agent, a cost-quality LLM router, an autonomous Docker terminal agent, ApexTrader, a sports betting platform, classroom behaviour detection, fake news detection, AstraLock, Hiring Desk, OutreachPilot (Java) and AdNexus.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="page-container py-16 sm:py-24">
      <p className="mono-label">{projects.length} case studies</p>
      <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Projects</h1>
      <p className="mt-4 max-w-[62ch] text-base text-muted">
        Every case study states the problem, the approach, the results and what broke on the
        way — numbers as measured, not rounded up. Read them in order, or filter down to the
        kind of work you are looking for.
      </p>

      <div className="mt-12">
        <ProjectFilter projects={projects} />
      </div>
    </div>
  );
}
