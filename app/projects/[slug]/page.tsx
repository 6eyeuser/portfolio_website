import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricRow } from "@/components/metric-tile";
import { ProjectEffect } from "@/components/project-effect";
import { Tag } from "@/components/tag";
import { VideoEmbed } from "@/components/video-embed";
import { profile } from "@/content/profile";
import { projectBodies } from "@/lib/mdx-bodies";
import { getProject, getProjects } from "@/lib/projects";

export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  const loadBody = projectBodies[slug];

  if (!project || !loadBody) notFound();

  const { default: Body } = await loadBody();

  const all = getProjects();
  const currentIndex = all.findIndex((item) => item.slug === project.slug);
  const next = currentIndex >= 0 ? all[(currentIndex + 1) % all.length] : undefined;
  const quietNext = next && next.slug !== project.slug ? next : undefined;

  const sourceLinks = [
    { label: "Source code", url: project.repo },
    ...(project.demo ? [{ label: "Live demo", url: project.demo }] : []),
    ...(project.links ?? []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    author: { "@type": "Person", name: profile.name },
    codeRepository: project.repo,
    keywords: project.stack.join(", "),
    inLanguage: "en",
  };

  return (
    <article className="page-container py-16 sm:py-24">
      <Link href="/projects" className="font-mono text-xs text-muted hover:text-accent">
        ← All projects
      </Link>

      <header className="mt-8">
        <p className="mono-label">{project.role}</p>
        <h1 className="mt-3 max-w-3xl text-2xl font-semibold sm:text-3xl">{project.title}</h1>
        <p className="mt-5 max-w-[62ch] text-lg text-muted">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </header>

      <div className="mt-10">
        <ProjectEffect variant={project.effect} className="effect-detail" />
      </div>

      <div className="mt-10 border-y border-line py-6">
        <MetricRow metrics={project.metrics} />
      </div>

      {project.video ? (
        <VideoEmbed url={project.video} title={`${project.title} walkthrough`} />
      ) : null}

      <div className="mt-2">
        <Body />
      </div>

      <footer className="mt-16 border-t border-line pt-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="mono-label">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {project.stack.map((item) => (
                <li key={item} className="font-mono text-xs text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mono-label">Links</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {sourceLinks.map((link) => (
                <li key={link.url}>
                  <a href={link.url} className="link" rel="noreferrer" target="_blank">
                    {link.label} ↗
                  </a>
                </li>
              ))}
              <li>
                <Link href="/contact" className="link">
                  Ask me about it
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {quietNext ? (
          <div className="mt-12 border-t border-line pt-8">
            <p className="mono-label">Next case study</p>
            <Link
              href={`/projects/${quietNext.slug}`}
              className="mt-2 inline-block text-lg font-semibold tracking-tight hover:text-accent"
            >
              {quietNext.title} →
            </Link>
          </div>
        ) : null}
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
