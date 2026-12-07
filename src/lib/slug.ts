// Hand-picked shorter public URLs for projects whose stored slug is long or malformed.
const ALIASES: Record<string, string> = {
  "watch-stream-play-and-chat": "watch-stream",
};

/** URL-safe slug: lowercase, "&" becomes "and", everything else non-alphanumeric becomes one hyphen. */
export function cleanSlug(input: string): string {
  const clean = (input || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ALIASES[clean] || clean;
}
