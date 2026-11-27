import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        {...props}
        className="mt-14 mb-4 border-b border-line pb-3 font-mono text-[0.6875rem] uppercase tracking-widest text-muted"
      />
    ),
    h3: (props) => <h3 {...props} className="mt-8 mb-3 text-lg font-semibold" />,
    p: (props) => <p {...props} className="my-5 max-w-[68ch] text-base text-ink" />,
    ul: (props) => <ul {...props} className="my-5 max-w-[68ch] list-disc space-y-2 pl-5" />,
    ol: (props) => <ol {...props} className="my-5 max-w-[68ch] list-decimal space-y-2 pl-5" />,
    li: (props) => <li {...props} className="pl-1 marker:text-muted" />,
    strong: (props) => <strong {...props} className="font-semibold text-ink" />,
    em: (props) => <em {...props} className="italic" />,
    a: ({ href = "#", ...props }) =>
      href.startsWith("/") ? (
        <Link {...props} href={href} className="link" />
      ) : (
        <a {...props} href={href} className="link" rel="noreferrer" target="_blank" />
      ),
    code: (props) => (
      <code
        {...props}
        className="border border-line bg-line/30 px-1 py-0.5 font-mono text-xs"
      />
    ),
    blockquote: (props) => (
      <blockquote
        {...props}
        className="my-6 max-w-[68ch] border-l-2 border-accent pl-4 text-sm text-muted"
      />
    ),
    table: (props) => (
      <div className="my-8 overflow-x-auto border border-line">
        <table {...props} className="w-full border-collapse text-left text-sm" />
      </div>
    ),
    thead: (props) => <thead {...props} className="border-b border-line" />,
    th: (props) => (
      <th
        {...props}
        className="px-4 py-2 font-mono text-[0.6875rem] font-normal uppercase tracking-widest text-muted"
      />
    ),
    tr: (props) => <tr {...props} className="border-b border-line last:border-b-0" />,
    td: (props) => <td {...props} className="px-4 py-2.5 align-top tabular-nums" />,
    hr: () => <hr className="my-10 border-line" />,
    ...components,
  };
}
