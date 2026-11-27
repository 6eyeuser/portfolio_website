import type { Metadata } from "next";
import Link from "next/link";
import { contact, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Legal & disclaimer",
  description:
    "How the content on this portfolio should be read, what the contact form stores, and the limits of what is published here.",
  alternates: { canonical: "/legal" },
};

const updated = "27 November 2026";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-8">
      <h2 className="mono-label">
        {index} / {title}
      </h2>
      <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

export default function LegalPage() {
  return (
    <div className="page-container py-16 sm:py-24">
      <p className="mono-label">Last updated {updated}</p>
      <h1 className="mt-4 max-w-3xl text-2xl font-semibold sm:text-3xl">Legal & disclaimer</h1>
      <p className="mt-5 max-w-[64ch] text-lg text-muted">
        A plain-language statement of what this site is, how its numbers should be read, and what
        happens to anything you send through it. It is written to be accurate rather than
        exhaustive.
      </p>

      <div className="mt-14 space-y-10">
        <Section id="scope" index="01" title="What this site is">
          <p>
            This is the personal portfolio of {profile.name}, an individual software and AI
            engineer based in {profile.location}. It is not a company website, an online shop, or
            a hosted product. Nothing here is sold, and no account is required to read it.
          </p>
          <p>
            Case studies describe work I designed, built or contributed to. Where a project was a
            team effort, the role line on that page says which part was mine.
          </p>
        </Section>

        <Section id="numbers" index="02" title="Numbers, benchmarks and projections">
          <p>
            Every metric on a case study is a measurement taken on the dataset, harness and
            hardware stated alongside it, and each project ships with the evaluation code that
            produced its figures. They are records of what was observed in that specific setting —
            not promises, guarantees, or benchmarks for your data, hardware or workload.
          </p>
          <p>
            Two kinds of figures are labelled in place: simulated results (for example the
            projected cost figures in AstraLock, which come from a simulation rather than a
            deployment) and projected or estimated values. Dataset scores such as{" "}
            <span className="text-ink">53.51% execution accuracy on BIRD Dev</span> are comparable
            only with the same split and evaluation settings.
          </p>
          <p>
            Measurements age. A number that was accurate when a case study was written may no
            longer describe the current version of that project, its dependencies, or its hosted
            demo.
          </p>
        </Section>

        <Section id="advice" index="03" title="Not professional advice">
          <p>
            Nothing on this site is financial, investment, trading, legal, medical or tax advice.
            The trading and sports-wagering projects are engineering case studies: they document
            architecture, evaluation and failure modes. They are not signals, strategies,
            recommendations, or an invitation to place a bet or a trade.
          </p>
          <p>
            Demo links point at development deployments that may be paused, rate-limited or
            intentionally incomplete. They exist to show the interface, not to transact.
          </p>
        </Section>

        <Section id="links" index="04" title="External links and third-party services">
          <p>
            This site links to GitHub, Kaggle, Streamlit, Vercel, YouTube, Google Drive, LeetCode,
            Codeforces, CodeChef and social platforms. Those sites are controlled by other
            organisations and governed by their own terms and privacy policies. I do not control
            their content, availability, or how they handle your data.
          </p>
          <p>
            The DSA &amp; CP page reads public profile statistics from those platforms at request
            time. If a platform is unreachable or changes its markup, the page shows the last
            values it recorded instead.
          </p>
        </Section>

        <Section id="contact-data" index="05" title="What the contact form stores">
          <p>
            The contact form asks for a name, an email address and a message. Those three fields
            are sent to my email inbox through Resend, with your address set as the reply-to so I
            can answer directly. Messages are kept only as long as needed to reply and to keep a
            record of the conversation, and they are never sold, published, or added to a mailing
            list.
          </p>
          <p>
            Two supporting services process the submission: Cloudflare Turnstile runs the bot
            check, and Resend delivers the email. Both receive the request contents as part of that
            delivery.
          </p>
          <p>
            To limit abuse, the server derives a truncated SHA-256 hash of your IP address and
            keeps a short-lived counter in memory. The raw IP is not stored, the hash is not
            written to a database, and it is never used to identify or profile a visitor. You can
            ask me to delete a message you sent at any time by writing to{" "}
            <a href={`mailto:${contact.email}`} className="link">
              {contact.email}
            </a>
            .
          </p>
        </Section>

        <Section id="cookies" index="06" title="Cookies, storage and analytics">
          <p>
            This site sets no advertising or cross-site tracking cookies, and it runs no analytics
            or session-recording scripts. There is no consent banner because there is nothing to
            consent to.
          </p>
          <p>
            One value is stored in your browser: <span className="font-mono text-xs">localStorage.theme</span>{" "}
            remembers whether you chose the light or dark theme. It stays on your device and is
            never transmitted. Cloudflare Turnstile may set its own challenge cookie when the
            contact form loads.
          </p>
          <p>
            The hosting provider and the platforms linked above may keep standard server logs —
            IP address, user agent, timestamp, requested path — under their own retention policies.
            I do not combine those logs with anything else.
          </p>
        </Section>

        <Section id="ip" index="07" title="Copyright and reuse">
          <p>
            The writing, layout, illustrations and animation code on this site are © {new Date().getFullYear()}{" "}
            {profile.name}, all rights reserved. You are welcome to quote a passage or link to a
            case study with attribution. Republishing a page in full, or reusing the design, the
            portrait, or the canvas scenes as your own, is not permitted without asking first.
          </p>
          <p>
            Source code in the linked repositories is governed by the licence in each repository,
            not by this page. If a repository has no licence file, treat the code as
            all-rights-reserved and ask before reusing it.
          </p>
        </Section>

        <Section id="warranty" index="08" title="No warranty, and limits">
          <p>
            This site and everything on it are provided &ldquo;as is&rdquo;, without warranties of
            any kind, express or implied, including fitness for a particular purpose and
            non-infringement. I try to keep facts, dates and links correct, but I do not warrant
            that the content is complete, current or error-free, and I may change or remove
            material at any time without notice.
          </p>
          <p>
            To the extent permitted by law, I am not liable for any loss or damage arising from
            use of this site, from reliance on anything published on it, or from any third-party
            site it links to. This does not exclude liability that cannot lawfully be excluded.
          </p>
        </Section>

        <Section id="law" index="09" title="Governing law and changes">
          <p>
            These terms are governed by the laws of India, and any dispute relating to this site is
            subject to the jurisdiction of the courts at Jhansi, Uttar Pradesh.
          </p>
          <p>
            If this page changes, the date at the top changes with it. Questions about any of the
            above, including a request to remove something you sent me, can go to{" "}
            <a href={`mailto:${contact.email}`} className="link">
              {contact.email}
            </a>
            .
          </p>
        </Section>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-8 text-sm">
        <Link href="/" className="link">
          Home
        </Link>
        <Link href="/projects" className="link">
          Case studies
        </Link>
        <Link href="/contact" className="link">
          Contact
        </Link>
      </div>
    </div>
  );
}
