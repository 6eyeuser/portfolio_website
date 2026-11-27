import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-container py-24 sm:py-32">
      <p className="font-mono text-[0.6875rem] uppercase tracking-widest text-muted">404</p>
      <h1 className="mt-4 text-xl font-semibold">That page does not exist.</h1>
      <p className="mt-4 max-w-[52ch] text-base text-muted">
        The link may be old, or the case study may have been renamed.
      </p>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <Link href="/" className="link">
          Home
        </Link>
        <Link href="/projects" className="link">
          Projects
        </Link>
        <Link href="/contact" className="link">
          Contact
        </Link>
      </div>
    </div>
  );
}
