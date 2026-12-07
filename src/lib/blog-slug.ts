import { cleanSlug } from "@/lib/slug";

/** Public blog URL slug: the title, hyphenated and capped at ~80 chars on a word boundary. Falls back to the stored slug. */
export function publicBlogSlug(title: string, storedSlug: string): string {
  const full = cleanSlug(title);
  if (!full) return storedSlug;
  if (full.length <= 80) return full;
  const cut = full.slice(0, 80);
  return cut.slice(0, Math.max(cut.lastIndexOf("-"), 20));
}
