import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Cursor } from "@/components/cursor";
import { CvDetect } from "@/components/cv-detect";
import { NeuralField } from "@/components/neural-field";
import { ScrollReveal } from "@/components/scroll-reveal";
import { contact, profile } from "@/content/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.intro,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: profile.headline,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.headline,
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.headline,
  url: profile.siteUrl,
  email: contact.email,
  sameAs: [profile.github, ...contact.socials.map((social) => social.href)],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bundelkhand Institute of Engineering and Technology, Jhansi",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-page text-ink antialiased">
        <script src="/theme.js" />
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div aria-hidden="true" className="page-grid" />
        <NeuralField />
        <Cursor />
        <CvDetect />
        <ScrollReveal />

        <div className="relative z-10">
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
