import { contact } from "@/content/profile";

/**
 * Email, phone and every social account, as one quiet two-column list.
 */
export function ContactLinks() {
  const rows = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone", value: contact.phone, href: `tel:${contact.phoneHref}` },
    ...contact.socials.map((social) => ({
      label: social.label,
      value: social.handle,
      href: social.href,
    })),
  ];

  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {rows.map((row) => (
        <li key={row.label} className="border-b border-line">
          <a
            href={row.href}
            className="group flex items-baseline justify-between gap-4 py-3"
            {...(row.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <span className="mono-label">{row.label}</span>
            <span className="truncate text-sm text-muted transition-colors duration-200 group-hover:text-accent">
              {row.value}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
