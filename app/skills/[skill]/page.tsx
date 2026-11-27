import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectRow } from "@/components/project-row";
import { getProjects } from "@/lib/projects";
import { getSkillEntry, projectsForSkill, skillEntries } from "@/lib/skill-projects";

export const dynamicParams = false;

type PageProps = { params: Promise<{ skill: string }> };

export async function generateStaticParams() {
  return skillEntries().map((entry) => ({ skill: entry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { skill } = await params;
  const entry = getSkillEntry(skill);
  if (!entry) return {};

  const matches = projectsForSkill(entry.item);
  const description = matches.length
    ? `Case studies by Kartik Kumar built with ${entry.item}: ${matches
        .map((project) => project.title)
        .join(", ")}.`
    : `Kartik Kumar's toolkit: ${entry.item}.`;

  return {
    title: `${entry.item} projects`,
    description,
    alternates: { canonical: `/skills/${entry.slug}` },
    // An empty result is a dead end for search; keep it out of the index.
    ...(matches.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function SkillPage({ params }: PageProps) {
  const { skill } = await params;
  const entry = getSkillEntry(skill);
  if (!entry) notFound();

  const all = getProjects();
  const matches = projectsForSkill(entry.item);

  return (
    <div className="page-container py-16 sm:py-24">
      <Link href="/#toolkit" className="font-mono text-xs text-muted hover:text-accent">
        ← Toolkit
      </Link>

      <p className="mono-label mt-8">Skill</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{entry.item}</h1>
      <p className="mt-3 font-mono text-[0.6875rem] uppercase tracking-widest text-muted">
        {entry.group}
      </p>

      <p className="mt-5 max-w-[62ch] text-base text-muted">
        {matches.length > 0
          ? `${matches.length} of ${all.length} case studies declare ${entry.item} in their stack.`
          : `No case study in the current set declares ${entry.item} in its stack — it is part of the wider toolkit rather than a shipped project.`}
      </p>

      {matches.length > 0 ? (
        <div className="mt-12">
          {matches.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      ) : null}

      <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-8 text-sm">
        <Link href="/projects" className="link">
          All {all.length} projects
        </Link>
        <Link href="/coding" className="link">
          Coding profile
        </Link>
        <Link href="/#toolkit" className="link ml-auto">
          Back to skills
        </Link>
      </div>
    </div>
  );
}
