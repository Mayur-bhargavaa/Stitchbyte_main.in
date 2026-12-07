"use client";

import { useEffect } from "react";
import { newEventId, trackEvent } from "@/lib/meta-events";

/** Fires Meta `Schedule` + GA4 `schedule_call` once per browser session when a booking is confirmed. */
export default function BookingConfirmedTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("stitchbyte_schedule_sent")) return;
      sessionStorage.setItem("stitchbyte_schedule_sent", "1");
    } catch {
      /* storage blocked: still fire once for this mount */
    }
    trackEvent("Schedule", newEventId(), { source: "strategy_call" });
  }, []);
  return null;
}
