"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Unique id shared by the browser Pixel event and the server CAPI event for deduplication. */
export function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

export function hasMarketingConsent(): boolean {
  try {
    return localStorage.getItem("stitchbyte_cookie_consent") === "accepted";
  } catch {
    return false;
  }
}

/** Fires a standard Meta Pixel event (consent is enforced by fbq('consent') in layout). */
export function trackMeta(event: "Lead" | "Contact" | "Schedule", eventId: string, params: Record<string, unknown> = {}) {
  try {
    window.fbq?.("track", event, params, { eventID: eventId });
  } catch {
    /* never break the page for analytics */
  }
}

/** Meta custom event (not one of the standard events), e.g. a click that is only an intent signal. */
export function trackMetaCustom(event: string, eventId: string, params: Record<string, unknown> = {}) {
  try {
    window.fbq?.("trackCustom", event, params, { eventID: eventId });
  } catch {
    /* never break the page for analytics */
  }
}

/** GA4 event via the gtag.js installed in layout (consent mode is set there). */
export function trackGa4(name: string, params: Record<string, unknown> = {}) {
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* never break the page for analytics */
  }
}

// Same business moment, named per platform.
const GA4_NAMES = { Lead: "generate_lead", Contact: "contact_click", Schedule: "schedule_call" } as const;

/**
 * One call per business event: Meta Pixel + GA4.
 *   Lead     = a form was sent
 *   Contact  = WhatsApp / phone / email was tapped
 *   Schedule = a call was actually booked (fired from /booking-confirmed, not on the button click)
 * The Meta eventId must match the one sent to the server (Conversions API) for deduplication.
 */
export function trackEvent(event: "Lead" | "Contact" | "Schedule", eventId: string, params: Record<string, unknown> = {}) {
  trackMeta(event, eventId, params);
  trackGa4(GA4_NAMES[event], params);
}

/** Click on a "Book a Strategy Call" button. Intent only, so it is NOT a Meta Schedule event. */
export function trackStrategyCallClick(params: Record<string, unknown> = {}) {
  trackMetaCustom("StrategyCallClick", newEventId(), params);
  trackGa4("strategy_call_click", params);
}
