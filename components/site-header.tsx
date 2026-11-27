"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";

function Glyph({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[1.125rem] shrink-0 sm:hidden"
    >
      {children}
    </svg>
  );
}

function Folder() {
  return (
    <Glyph>
      <path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h3.6l1.7 2.2h9.7A1.5 1.5 0 0 1 21 9.7v8.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
      <path d="M3 11.4h18" />
    </Glyph>
  );
}

function Briefcase() {
  return (
    <Glyph>
      <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5" />
      <path d="M3 13h18" />
    </Glyph>
  );
}

function Grid() {
  return (
    <Glyph>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
    </Glyph>
  );
}

function Brackets() {
  return (
    <Glyph>
      <path d="M9 7 4 12l5 5" />
      <path d="m15 7 5 5-5 5" />
    </Glyph>
  );
}

function Person() {
  return (
    <Glyph>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </Glyph>
  );
}

function Document() {
  return (
    <Glyph>
      <path d="M7 3h6.8L18 7.2V21H7z" />
      <path d="M13.5 3v4.5H18" />
      <path d="M9.8 12.5h5.4M9.8 16.2h5.4" />
    </Glyph>
  );
}

function Envelope() {
  return (
    <Glyph>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 7.2 8.5 6 8.5-6" />
    </Glyph>
  );
}

const navigation = [
  { href: "/projects", label: "Work", Glyph: Folder },
  { href: "/#experience", label: "Experience", Glyph: Briefcase },
  { href: "/#toolkit", label: "Skills", Glyph: Grid },
  { href: "/coding", label: "DSA & CP", Glyph: Brackets },
  { href: "/about", label: "About", Glyph: Person },
  { href: "/resume", label: "Resume", Glyph: Document },
  { href: "/contact", label: "Contact", Glyph: Envelope },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : undefined}>
      <div className="page-container relative flex h-16 items-center justify-between gap-2 sm:h-[4.5rem] sm:gap-6 lg:h-20">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-2 text-sm font-semibold tracking-tight sm:text-base"
        >
          <span className="sm:hidden">{profile.shortName}</span>
          <span className="hidden sm:inline">{profile.name}</span>
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-0.5 text-muted sm:gap-5 lg:gap-7"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className="inline-flex items-center justify-center p-1 transition-colors duration-200 hover:text-ink sm:p-0 sm:text-xs lg:text-sm"
            >
              <span className="hidden sm:inline" aria-hidden="true">
                {item.label}
              </span>
              <item.Glyph />
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
