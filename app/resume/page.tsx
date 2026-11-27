import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { PrintButton } from "@/components/print-button";
import { contact, education, experience, profile, skills } from "@/content/profile";
import { getOriginal } from "@/lib/documents";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Kartik Kumar's current resume: evaluated AI systems, computer vision research at IIT Bhubaneswar and full-stack engineering.",
  alternates: { canonical: "/resume" },
};

const resumeOriginal = getOriginal("resume");

export default function ResumePage() {
  const projects = getProjects().filter((project) => project.featured);

  return (
    <div className="page-container py-16 sm:py-24">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="mono-label">Resume</p>
          <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">{profile.name}</h1>
          <p className="mt-2 text-base text-muted">{profile.role}</p>
          <p className="mt-3 font-mono text-xs text-muted">
            {profile.location} · {contact.email} · {contact.phone}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-3">
          <PrintButton
            label="Print / save as PDF"
            originalLabel="Print original PDF"
            file={resumeOriginal.view}
          />
          <a
            href={contact.email ? `mailto:${contact.email}` : "/contact"}
            className="inline-flex items-center border border-line px-4 py-2 text-sm text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Email
          </a>
          <a
            href={resumeOriginal.download}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-ink bg-ink px-4 py-2 text-sm text-page transition-colors duration-200 hover:border-accent hover:bg-accent"
          >
            Download PDF
          </a>
        </div>
      </div>

      <p className="mt-8 max-w-[68ch] text-sm text-muted">
        This page is the readable version of the resume. Printing it, or the download button, opens the original
        document, and every project links out to its own case study with the full harness.
      </p>

      <div className="mt-14 space-y-14">
        <section>
          <h2 className="mono-label">Summary</h2>
          <p className="mt-3 max-w-[68ch] text-sm">
            Final-year B.Tech CSE student (graduating 2027, available from August 2027)
            targeting software and AI engineering roles. Built evaluated, production-minded
            systems: a local text-to-SQL agent, a cost-quality LLM router and a sandboxed
            terminal agent, plus computer-vision research at IIT Bhubaneswar. Strong in Python,
            TypeScript and C++.
          </p>
        </section>

        <section>
          <h2 className="mono-label">Experience</h2>
          <ul className="mt-4 space-y-6">
            {experience.map((entry) => (
              <li key={entry.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-medium">
                    {entry.role} · {entry.org}
                  </p>
                  <p className="font-mono text-xs text-muted">{entry.period}</p>
                </div>
                <p className="mt-1.5 max-w-[68ch] text-sm text-muted">{entry.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mono-label">Selected projects</h2>
          <ul className="mt-4 space-y-6">
            {projects.map((project) => (
              <li key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm font-medium hover:text-accent"
                  >
                    {project.title}
                  </Link>
                  <p className="font-mono text-[0.6875rem] text-muted">
                    {project.stack.slice(0, 4).join(" · ")}
                  </p>
                </div>
                <p className="mt-1.5 max-w-[68ch] text-sm text-muted">{project.summary}</p>
                <p className="mt-1.5 font-mono text-xs text-ink">
                  {project.metrics.map((metric) => metric.value).join("  ·  ")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mono-label">Education</h2>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-medium">{education.school}</p>
            <p className="font-mono text-xs text-muted">{education.period}</p>
          </div>
          <p className="mt-1 text-sm text-muted">
            {education.degree} · {education.detail}
          </p>
        </section>

        <section>
          <h2 className="mono-label">Technical skills</h2>
          <dl className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.id}>
                <dt className="text-xs font-medium">{group.label}</dt>
                <dd className="mt-1 font-mono text-xs leading-relaxed text-muted">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="no-print">
          <h2 className="mono-label">Links</h2>
          <div className="mt-4">
            <ContactLinks />
          </div>
        </section>
      </div>
    </div>
  );
}
