import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { education, experience, profile, skills } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kartik Kumar is a final-year B.Tech CSE student at BIET Jhansi and a computer vision research intern at IIT Bhubaneswar, building evaluated AI and backend systems.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="page-container py-16 sm:py-24">
      <p className="mono-label">About</p>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-16">
        <div>
          <h1 className="max-w-3xl text-2xl font-semibold sm:text-3xl">{profile.name}</h1>
          <p className="mt-3 text-lg text-muted">{profile.role}</p>
        </div>
        <div className="order-first lg:order-none">
          <div className="border border-line p-2">
            <Image
              src={profile.photo}
              alt={`${profile.name} portrait`}
              width={656}
              height={763}
              sizes="(min-width: 1024px) 208px, 60vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div className="max-w-[62ch]">
          <p className="text-base">
            I am a final-year B.Tech Computer Science student at BIET Jhansi, graduating in
            2027, and I am available from August 2027. In mid-2026 I was a computer vision
            research intern at IIT Bhubaneswar, working on classroom behaviour and engagement
            detection.
          </p>
          <p className="mt-5 text-base text-muted">
            My strongest work is infrastructure for models rather than models alone: an agent
            that has to survive a hostile shell, a router that has to justify its savings, a
            text-to-SQL pipeline that has to say which stage failed. I like problems where the
            evaluation harness is part of the deliverable, because that is what turns a demo
            into something a team can depend on.
          </p>
          <p className="mt-5 text-base text-muted">
            Most of this is TypeScript and Python: Next.js and Node on one side, PyTorch,
            FastAPI and SQL on the other. I care about boring, typed, tested code — the kind
            that is easy to review and hard to break by accident.
          </p>

          <div className="mt-14">
            <p className="mono-label">02 / Experience</p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Experience</h2>
            <ExperienceTimeline entries={experience} />
          </div>
        </div>

        <aside className="space-y-12">
          <section>
            <h2 className="mono-label">Education</h2>
            <p className="mt-3 text-sm font-medium">{education.degree}</p>
            <p className="text-sm text-muted">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {education.period} · {education.detail}
            </p>
          </section>

          <section>
            <h2 className="mono-label">Skills</h2>
            <dl className="mt-4 space-y-5">
              {skills.map((group) => (
                <div key={group.id}>
                  <dt className="text-xs font-medium">{group.label}</dt>
                  <dd className="mt-1.5 font-mono text-xs leading-relaxed text-muted">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="mono-label">Elsewhere</h2>
            <div className="mt-4">
              <ContactLinks />
            </div>
          </section>

          <section className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/resume" className="link">
              Resume
            </Link>
            <Link href="/certificate" className="link">
              Internship certificate
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
