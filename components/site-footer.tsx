import Link from "next/link";
import { contact, profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-xs text-muted">
          <p className="font-mono uppercase tracking-widest">{profile.name}</p>
          <p className="mt-2">{profile.availability}</p>
          <p className="mt-1">{profile.location}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <a href={`mailto:${contact.email}`} className="link">
            Email
          </a>
          {contact.socials.slice(0, 4).map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="link"
              rel="noreferrer"
              target="_blank"
            >
              {social.label}
            </a>
          ))}
          <Link href="/resume" className="link">
            Resume
          </Link>
          <Link href="/legal" className="link">
            Legal &amp; disclaimer
          </Link>
        </div>
      </div>

      <div className="page-container pb-10">
        <p className="border-t border-line pt-5 font-mono text-[0.6875rem] uppercase tracking-widest text-muted">
          © {new Date().getFullYear()} {profile.name} · Work shown here is my own unless stated
        </p>
      </div>
    </footer>
  );
}
