import { youtubeId } from "@/lib/youtube";

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const id = youtubeId(url);
  if (!id) return null;

  return (
    <figure className="mt-10">
      <div className="relative aspect-video border border-line bg-line/20">
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <figcaption className="mono-label mt-3">Walkthrough</figcaption>
    </figure>
  );
}
