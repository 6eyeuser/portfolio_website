/** Extracts the video id from the YouTube URL shapes used on this site. */
export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.slice(1);
      return /^[\w-]{6,}$/.test(id) ? id : null;
    }
    if (parsed.hostname.endsWith("youtube.com") || parsed.hostname.endsWith("youtube-nocookie.com")) {
      const id = parsed.searchParams.get("v");
      if (id && /^[\w-]{6,}$/.test(id)) return id;
      const match = parsed.pathname.match(/^\/(?:embed|shorts)\/([\w-]{6,})$/);
      return match?.[1] ?? null;
    }
    return null;
  } catch {
    return null;
  }
}
