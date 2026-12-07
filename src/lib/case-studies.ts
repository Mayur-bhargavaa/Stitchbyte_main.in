// Rules shared by /work and the case-study page.
import type { MarketingStudyData } from "@/lib/content";

export type StudyService = "websites" | "ads" | "automation" | "design";

export const SERVICE_TABS: { value: "all" | StudyService; label: string }[] = [
  { value: "all", label: "All" },
  { value: "websites", label: "Websites" },
  { value: "ads", label: "Ads" },
  { value: "automation", label: "Automation" },
  { value: "design", label: "Design" },
];

export const SERVICE_LABEL: Record<StudyService, string> = {
  websites: "Websites",
  ads: "Ads",
  automation: "Automation",
  design: "Design",
};

type ServiceInput = Pick<MarketingStudyData, "service" | "category">;

/** Studies saved before the service field existed: performance work is Ads, SEO work is Websites. */
export function studyService(s: ServiceInput): StudyService {
  if (s.service) return s.service;
  return s.category === "seo" ? "websites" : "ads";
}

/**
 * Numbers (before/after, results, metrics) are only public once the client has approved them.
 * Unapproved studies still show their story, just without figures.
 */
export function numbersPublic(s: Pick<MarketingStudyData, "numbersApproved">): boolean {
  return s.numbersApproved === true;
}

export function publicBeforeAfter(s: Pick<MarketingStudyData, "numbersApproved" | "beforeAfter">) {
  return numbersPublic(s) ? (s.beforeAfter || []).slice(0, 3) : [];
}
