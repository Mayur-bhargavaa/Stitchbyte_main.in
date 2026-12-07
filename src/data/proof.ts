// Proof assets shown on the homepage. Both are empty on purpose: each block renders only when filled in.

/** Public link to your Google Business Profile reviews (e.g. the "Share review form" link). Empty = link hidden. */
export const GOOGLE_REVIEWS_URL = "";

/**
 * Client logos for the strip under the homepage reviews.
 * Add a file under /public/clients/ and an entry here. Only add a client that has agreed to be shown.
 * Example: { name: "Basikali", src: "/clients/basikali.svg", href: "/marketing/basikali-performance-marketing" }
 */
export interface ClientLogo {
  name: string;
  src: string;
  href?: string;
}
export const CLIENT_LOGOS: ClientLogo[] = [];
