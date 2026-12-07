import type { Metadata } from "next";
import { BRAND_SUFFIX } from "@/lib/seo";

const BASE = "https://stitchbyte.in";

/**
 * One title, one social title, one description per page, all saying the same thing.
 * - `title` is the page's own title WITHOUT the brand; the root layout template adds " | StitchByte".
 * - The Open Graph and Twitter titles are the same text with the brand added, because social cards
 *   do not use the layout template.
 * - No keywords tag. og:type is "website" unless you pass "article" (blog posts only).
 */
export function pageMetadata(opts: {
    title: string;
    description: string;
    path: string;
    type?: "website" | "article";
    image?: string;
}): Metadata {
    const url = `${BASE}${opts.path === "/" ? "" : opts.path}`;
    const social = `${opts.title}${BRAND_SUFFIX}`;
    const image = opts.image || "/og-image.png";
    return {
        title: opts.title,
        description: opts.description,
        alternates: { canonical: url },
        openGraph: {
            title: social,
            description: opts.description,
            url,
            siteName: "StitchByte",
            type: opts.type || "website",
            images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
        },
        twitter: { card: "summary_large_image", title: social, description: opts.description, images: [image] },
    };
}
