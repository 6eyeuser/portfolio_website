export type DocumentKind = "resume" | "certificate";

type Original = {
  /** Opens the authoritative document the reader can print. */
  view: string;
  /** Forces a file download of the same document. */
  download: string;
};

/**
 * The signed originals live in the owner's drive, not in this repository, so
 * there is a single copy to keep current. `view` is what the print action hands
 * off to; `download` returns the file itself.
 */
const originals: Record<DocumentKind, Original> = {
  resume: {
    view: "https://docs.google.com/document/d/1qBqB34fMbukmT7lcnWsjkE9h1ZoK4Q2JEfeDnv45bro/edit?usp=sharing",
    download:
      "https://docs.google.com/document/d/1qBqB34fMbukmT7lcnWsjkE9h1ZoK4Q2JEfeDnv45bro/export?format=pdf",
  },
  certificate: {
    view: "https://drive.google.com/file/d/1nrnYvcedzq4Kfp0YxXm5Mg8t2OvypRxM/view?usp=sharing",
    download: "https://drive.google.com/uc?export=download&id=1nrnYvcedzq4Kfp0YxXm5Mg8t2OvypRxM",
  },
};

export function getOriginal(kind: DocumentKind): Original {
  return originals[kind];
}
