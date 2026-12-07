// One definition of a client review, shared by the API, the homepage and /reviews.
// Rules enforced here (not per page) so the two pages can never disagree:
//  - a review needs the client's permission to be public (permissionGranted !== false)
//  - a review that quotes a figure (40%, 2x ...) must link to the case study behind it
//  - names are shown with normal capitalisation

export interface ReviewCard {
  name: string;
  /** Role and business, e.g. "Founder, Basikali" */
  role?: string;
  reviewTitle?: string;
  reviewText: string;
  rating: number;
  avatarUrl?: string;
  /** Service delivered, e.g. "Web Dev", "Ads", "SEO" */
  serviceType?: string;
  projectMonth?: string;
  projectYear?: string;
  projectSize?: string;
  /** Only true when the studio has confirmed the person is a real client. Never assumed. */
  isVerified?: boolean;
  tags?: string[];
  projectDuration?: string;
  /** Page that backs up any figure in the review: "/marketing/..." or an https:// URL */
  caseStudyUrl?: string;
  /** Written permission from the client to publish their name and words. false = hidden everywhere. */
  permissionGranted?: boolean;
}

// "40%", "148 %", "2x", "3×", "40 percent". Not durations like "3 weeks" or "24 hours".
const FIGURE = /\d[\d,.]*\s?(%|percent\b|x\b|×)/i;

export function hasFigureClaim(...texts: (string | undefined)[]): boolean {
  return texts.some((t) => !!t && FIGURE.test(t));
}

/** Only same-site paths or https links; anything else is dropped. */
export function safeCaseStudyUrl(value: unknown): string {
  if (typeof value !== "string") return "";
  const v = value.trim();
  if (/^\/(?!\/)[\w\-./?=&#%]*$/.test(v)) return v;
  if (/^https:\/\/[^\s"'<>]+$/.test(v)) return v;
  return "";
}

/** "rohit sharma" -> "Rohit Sharma". Names that already have capitals are left alone ("McDonald", "D'Souza"). */
export function formatName(name: string): string {
  const n = name.trim();
  if (n !== n.toLowerCase()) return n;
  return n.replace(/(^|[\s'-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Clean any incoming object (database row or API payload) into a ReviewCard. */
export function normalizeReview(item: unknown): ReviewCard {
  const r = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
  return {
    name: formatName(str(r.name)),
    role: str(r.role),
    reviewTitle: str(r.reviewTitle),
    reviewText: str(r.reviewText),
    rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
    avatarUrl: str(r.avatarUrl),
    serviceType: str(r.serviceType),
    projectMonth: str(r.projectMonth),
    projectYear: str(r.projectYear),
    projectSize: str(r.projectSize),
    isVerified: r.isVerified === true,
    tags: Array.isArray(r.tags) ? r.tags.filter((t): t is string => typeof t === "string" && !!t.trim()) : [],
    projectDuration: str(r.projectDuration),
    caseStudyUrl: safeCaseStudyUrl(r.caseStudyUrl),
    // Reviews saved before this field existed have no value: treated as allowed. Only an explicit false hides.
    permissionGranted: r.permissionGranted === false ? false : true,
  };
}

/** Whether a review may be shown publicly. */
export function isPublishable(r: ReviewCard): boolean {
  if (!r.name || !r.reviewText) return false;
  if (r.permissionGranted === false) return false;
  if (hasFigureClaim(r.reviewText, r.reviewTitle) && !r.caseStudyUrl) return false;
  return true;
}

export function publicReviews(items: unknown): ReviewCard[] {
  return (Array.isArray(items) ? items : []).map(normalizeReview).filter(isPublishable);
}

/** "Mar 2026", "2026" or "" */
export function reviewDate(r: ReviewCard): string {
  return [r.projectMonth, r.projectYear].filter(Boolean).join(" ");
}

// Shown only when the database has no reviews. Same list for both pages (it used to be copied in three places).
export const DEFAULT_REVIEWS: ReviewCard[] = [
  {
    name: "Ritika Sharma",
    role: "Founder, Basikali",
    reviewTitle: "Amazing website delivery",
    reviewText: "StitchByte delivered an amazing website for our brand. The design, speed and overall experience exceeded our expectations. Highly recommended!",
    rating: 5,
    isVerified: true,
    serviceType: "Web Dev",
    tags: ["Website Development", "UI/UX Design", "SEO"],
    projectDuration: "Project completed in 2 weeks",
    caseStudyUrl: "/marketing/basikali-performance-marketing",
  },
  {
    name: "Aman Khurana",
    role: "Founder, The Urban Kart",
    reviewTitle: "High-quality Shopify store",
    reviewText: "Working with StitchByte was one of the best decisions for our business. They understood our requirements deeply and delivered a high-quality Shopify store with complete brand setup. The team was responsive, professional and delivered on time.",
    rating: 5,
    isVerified: true,
    serviceType: "Web Dev",
    tags: ["Shopify Development", "Branding", "Performance Marketing"],
    projectDuration: "Project completed in 3 weeks",
  },
  {
    name: "Karan Mehta",
    role: "Director, Shivam Garden",
    reviewTitle: "End-to-end digital growth",
    reviewText: "Great experience with StitchByte! They handled our social media, ad campaigns and website development end-to-end. We saw a significant growth in leads within the first month itself.",
    rating: 5,
    isVerified: true,
    serviceType: "Ads",
    tags: ["Social Media Management", "Meta Ads", "Website"],
    projectDuration: "Project completed in 1 month",
  },
].map((r) => ({ ...r, permissionGranted: true }));
