// Starting prices shown on service pages, the homepage strip and /pricing. Edit here only.
//
// confirmed: true  = price the business has actually charged / fixed.
// confirmed: false = planning figure from the growth plan. CONFIRM before running ads to these pages.
export interface PriceEntry {
  label: string;
  /** Shown big, e.g. "From ₹25,000" */
  price: string;
  /** Small line under it */
  unit?: string;
  confirmed: boolean;
}

export const PRICES = {
  websiteBasic: { label: "Basic website", price: "From ₹25,000", unit: "one-time", confirmed: false },
  businessLaunch: { label: "Business Launch System", price: "From ₹39,999", unit: "one-time, fuller package", confirmed: true },
  metaAds: { label: "Meta Ads management", price: "From ₹15,000", unit: "per month, plus ad spend", confirmed: false },
  socialDesign: { label: "Social media and graphic design", price: "From ₹12,000", unit: "per month", confirmed: false },
  automation: { label: "Automation setup", price: "From ₹15,000", unit: "one-time setup", confirmed: false },
} satisfies Record<string, PriceEntry>;

/**
 * Crossed-out "original" prices and "% off" badges on /prebuilt.
 * Keep false until you have confirmed every original price was really charged to real customers.
 * Showing a discount from a price nobody paid is misleading.
 */
export const SHOW_ORIGINAL_PRICES = false;

/**
 * The line under every prebuilt price. `included` is what the site already promises elsewhere
 * (one-time payment, full source code, lifetime licence, set-up on your domain).
 * Fill the rest in only when they are decided; empty ones are not shown.
 */
export const PREBUILT_TERMS = {
  included: "One-time price. Includes the full source code, a lifetime licence and set-up on your domain and hosting.",
  customisation: "Branding changes are covered; anything beyond that is quoted in writing before work starts.",
  support: "", // e.g. "30 days of fixes included."
  hosting: "Domain and hosting are in your name and paid by you directly.",
  gst: "", // e.g. "GST extra at 18%."
  payment: "", // e.g. "50% to start, 50% on handover."
};

export function prebuiltTermsLine(): string {
  const t = PREBUILT_TERMS;
  return [t.included, t.customisation, t.support, t.hosting, t.gst, t.payment].filter(Boolean).join(" ");
}
