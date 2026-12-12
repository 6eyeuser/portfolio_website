# Kartik Kumar — portfolio

Minimalist portfolio: Next.js 15 App Router, React Server Components, TypeScript strict,
Tailwind v4 tokens, MDX case studies with build-time-validated frontmatter, and a typed
contact endpoint.

## Run

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://127.0.0.1:3100
npm run build && npm start
npm test                     # vitest unit tests
npm run typecheck
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Hero with photo, four featured case studies, experience timeline, toolkit, contact |
| `/projects` | All eleven case studies, filterable by tag |
| `/projects/[slug]` | Case study with its own canvas animation, video, metrics and links |
| `/coding` | DSA and competitive-programming record, read live from LeetCode, Codeforces and CodeChef |
| `/skills/[skill]` | Case studies whose stack includes that skill; every toolkit chip links here |
| `/about` | Bio, experience timeline, education, skills, contact links |
| `/resume` | Current resume as structured HTML (print to PDF) |
| `/certificate` | IIT Bhubaneswar internship certificate |
| `/contact` | Contact form plus direct links |
| `/legal` | Legal and disclaimer: content accuracy, contact-form data, cookies, reuse, liability |
| `/api/contact` | Validated contact endpoint |
| `/api/health` | Uptime check |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Motion and effects

- `components/cv-detect.tsx` — one bounding-box detection pass over the hero on load.
- `components/neural-field.tsx` — ambient node/edge canvas behind every page.
- `components/cursor.tsx` — dot plus 3D-tilting wireframe ring; expands on links and buttons.
- `components/scroll-reveal.tsx` — 14px fade-up reveal via IntersectionObserver.
- `components/project-effect.tsx` — one small canvas scene per project (`effect` in
  frontmatter: `sql`, `router`, `terminal`, `trading`, `settlement`, `vision`, `text`, `orbit`).

All four respect `prefers-reduced-motion`; the cursor also requires a fine pointer.

## Content

- `content/projects/*.mdx` — one file per case study. Frontmatter is validated by
  `content/schema.ts` (Zod); an invalid file **fails the build**, and the slug must match
  the filename. Add a file, then add its import to `lib/mdx-bodies.ts`.
- `content/profile.ts` — profile, contact links, experience, certificate, skills.
- `content/coding.ts` — coding-profile handles plus a snapshot of the last known numbers;
  `lib/coding.ts` reads LeetCode (GraphQL), Codeforces (official API) and CodeChef (public page)
  server-side, caches for an hour, and falls back to that snapshot per platform when a profile
  cannot be reached.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap, robots |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Contact email delivery |
| `IP_HASH_SALT` | Salt for hashing visitor IPs (never stored raw) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional Turnstile bot check |

Without Resend keys the endpoint validates, rate-limits and returns `ok` in development
(label `delivered: false`); in production it returns `email_not_configured` (503) instead of
pretending to send.

## Notes

- `/resume` and `/certificate` render readable HTML versions of both documents, but the originals are
  not stored in this repository. `lib/documents.ts` holds one entry per document with two links: `view`
  (the hosted document, opened by the print action and by Ctrl/Cmd+P) and `download` (a file export of
  the same document). Both point at the owner's Google Drive/Docs copies, so updating the document
  there is enough — no rebuild needed.
- MDX tables use `remark-gfm`; without it pipe rows render as literal text.
- Case-study data is rendered with `BarFigure` (`components/data-viz.tsx`) wherever a percentage
  comparison carries the argument; the underlying numbers are unchanged.
- YouTube embeds use `youtube-nocookie.com`, allowed by the CSP `frame-src`.
- CSP allows inline script because the App Router emits an inline bootstrap payload; a nonce
  would force dynamic rendering on a fully static site.
- The contact rate limiter is an in-memory sliding window, best-effort on serverless.
