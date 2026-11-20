import { isTrackingAllowed } from "@/lib/analytics-config";

/*
  Booking-focused conversion events for GA4, imported into Google Ads.

  Only a bare event name is sent. Never form input, never a health detail, never
  a quiz slug or answer. Every call is dropped on routes excluded from tracking
  (the sleep apnea test), so the HIPAA gating in analytics-config still holds.
*/
export type ConversionEvent =
  | "booking_click" // a schedule button or link that leads to the schedule page
  | "phone_click" // a tap on the practice phone number
  | "appointment_request" // the schedule request form was sent successfully
  | "contact_request"; // the contact form was sent successfully

export function trackEvent(name: ConversionEvent) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!isTrackingAllowed(window.location.pathname)) return;
  window.gtag("event", name, {});
}

/** Maps a clicked link to a conversion event, or null when it is not one. */
export function eventForHref(href: string): ConversionEvent | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (/^(https?:\/\/(www\.)?austinsleephealth\.com)?\/schedule\/?(#.*)?$/.test(href)) {
    return "booking_click";
  }
  return null;
}
