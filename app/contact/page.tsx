import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContactLinks } from "@/components/contact-links";
import { contact, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send Kartik Kumar a message about software engineering or AI engineering roles and projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page-container py-16 sm:py-24">
      <p className="mono-label">Contact</p>
      <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Send a message</h1>
      <p className="mt-4 max-w-[58ch] text-base text-muted">
        {profile.availability} — software engineering, machine learning and research, plus
        project work and internships. A role, an idea, or a question about one of the case
        studies: all welcome.
      </p>

      <div className="mt-12 grid gap-12 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:gap-16">
        <ContactForm />

        <aside className="space-y-10">
          <section>
            <h2 className="mono-label">Direct</h2>
            <div className="mt-3">
              <ContactLinks />
            </div>
          </section>

          <section>
            <h2 className="mono-label">Response</h2>
            <p className="mt-3 max-w-[36ch] text-sm text-muted">
              Messages go to {contact.email}. Expect a reply within a few days.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
