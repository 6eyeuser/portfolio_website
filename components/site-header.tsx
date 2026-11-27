import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";

const navigation = [
  { href: "/projects", label: "Work", mobile: true },
  { href: "/#experience", label: "Experience", mobile: false },
  { href: "/#toolkit", label: "Skills", mobile: false },
  { href: "/coding", label: "DSA & CP", mobile: false },
  { href: "/about", label: "About", mobile: true },
  { href: "/resume", label: "Resume", mobile: false },
  { href: "/contact", label: "Contact", mobile: true },
] as const;

export function SiteHeader() {
  return (
    <header className="relative border-b border-line">
      <div className="page-container flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          className="flex items-baseline gap-2 text-base font-semibold tracking-tight"
        >
          {profile.name}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-5 lg:gap-7">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs text-muted transition-colors duration-200 hover:text-ink sm:text-sm ${
                item.mobile ? "" : "hidden sm:inline"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
