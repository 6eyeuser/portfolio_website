import Link from "next/link";
import Image from "next/image";
import { ContactLinks } from "@/components/contact-links";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { FeaturedProject } from "@/components/featured-project";
import { contact, experience, profile, skills } from "@/content/profile";
import { getFeaturedProjects, getProjects } from "@/lib/projects";
import { skillSlug } from "@/lib/skill-projects";

export default function HomePage() {
  const projects = getProjects();
  const featured = getFeaturedProjects();

  return (
    <>
      <section className="page-container pb-16 pt-14 sm:pb-24 sm:pt-24">
        <p className="mono-label">
          {profile.availability} · {profile.location}
        </p>

        <div className="mt-6 flex items-start justify-between gap-4 sm:gap-6">
          <div className="min-w-0">
            <h1 data-detect className="text-xl font-semibold sm:text-3xl">
              {profile.name}
            </h1>
            <p data-detect className="mt-2 text-base text-muted sm:text-lg">
              {profile.role}
            </p>
          </div>

          <div className="relative size-32 shrink-0 overflow-hidden rounded-full border border-line bg-line/30 sm:size-48">
            <Image
              src={profile.photo}
              alt={`${profile.name} portrait`}
              fill
              priority
              sizes="(min-width: 640px) 192px, 128px"
              className="object-cover"
            />
          </div>
        </div>

        <p data-detect className="mt-10 max-w-[62ch] text-base">
          {profile.headline}
        </p>

        <p className="mt-4 max-w-[62ch] text-base text-muted">{profile.intro}</p>

        <div className="mt-10 max-w-[62ch] border-l border-accent/50 pl-5">
          <p className="mono-label">What I want to build</p>
          <p className="mt-3 text-base sm:text-lg">{profile.ambition}</p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
          <Link href="#work" className="link">
            Selected work
          </Link>
          <Link href="/resume" className="link">
            Resume
          </Link>
          <a href={`mailto:${contact.email}`} className="link">
            Email
          </a>
          <a href="#contact" className="link">
            Elsewhere
          </a>
        </div>
      </section>

      <section id="work" className="section scroll-mt-24">
        <div className="page-container">
          <div className="flex items-baseline justify-between gap-6">
            <h2 className="mono-label">01 / Selected work</h2>
            <Link href="/projects" className="font-mono text-xs text-muted hover:text-accent">
              All {projects.length} projects
            </Link>
          </div>

          <div className="mt-10 space-y-4">
            {featured.map((project, index) => (
              <FeaturedProject key={project.slug} project={project} index={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section scroll-mt-24">
        <div className="page-container">
          <p className="mono-label">02 / Experience</p>
          <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">Experience</h2>

          <ExperienceTimeline entries={experience} />
        </div>
      </section>

      <section id="toolkit" className="section scroll-mt-24">
        <div className="page-container">
          <p className="mono-label">03 / Toolkit</p>
          <p className="mt-3 text-sm text-muted">
            Click a skill to see the case studies that were built with it.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, index) => (
              <div key={group.id} data-reveal className="ambient-card">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-medium">{group.label}</h3>
                  <span className="font-mono text-[0.625rem] tabular-nums text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/skills/${skillSlug(item)}`}
                        className="inline-block border border-line px-2 py-1 font-mono text-[0.6875rem] leading-none text-muted transition-colors duration-200 hover:border-accent/50 hover:text-ink"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section scroll-mt-24">
        <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="mono-label">04 / Contact</p>
            <h2 className="mt-4 max-w-md text-xl font-semibold">
              Hiring for software, machine learning or research?
            </h2>
            <p className="mt-4 max-w-[52ch] text-sm text-muted">
              {profile.availability} — full-time, internship and project work, including
              research-heavy problems that still have to ship. The fastest way to judge the
              work is a case study; the fastest way to reach me is below.
            </p>
            <Link href="/contact" className="link mt-6 inline-block text-sm">
              Send a message →
            </Link>
          </div>

          <ContactLinks />
        </div>
      </section>
    </>
  );
}
