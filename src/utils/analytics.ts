import type { PostHog } from "posthog-js";

/*
 * Analytics with consent (described on /privacy):
 * - no choice yet: PostHog is not even downloaded, so nothing is sent or stored
 * - accepted: page views and loading speed, with a cookie that recognises the browser on later visits
 * - declined: the same without cookies ("on_reject" mode; needs cookieless mode switched on in the PostHog
 *   project settings, otherwise PostHog drops these events). PostHog itself skips loading speed in this mode.
 * Clicks, scrolling and the screen are never recorded, whatever is switched on in the PostHog project settings.
 * The choice itself is remembered in localStorage under CHOICE_KEY.
 */

export type Consent = "granted" | "denied";

const CHOICE_KEY = "mm-analytics-consent";
const KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;

let posthog: PostHog | null = null;

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CHOICE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

async function load(consent: Consent): Promise<PostHog | null> {
  if (!KEY) return null;
  if (posthog) return posthog;
  const ph = (await import("posthog-js")).default;
  ph.init(KEY, {
    api_host: "https://eu.i.posthog.com",
    cookieless_mode: "on_reject",
    /* Declined (or no PostHog consent stored yet while declined): run cookieless */
    opt_out_capturing_by_default: consent === "denied",
    capture_pageview: "history_change",
    /* These would send the time spent on a page and how far someone scrolled */
    capture_pageleave: false,
    disable_scroll_properties: true,
    property_denylist: ["$prev_pageview_duration"],
    /* Loading speed only: INP, the fourth metric, times clicks */
    capture_performance: { web_vitals: true, network_timing: false, web_vitals_allowed_metrics: ["LCP", "CLS", "FCP"] },
    autocapture: false,
    rageclick: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
  });
  if (consent === "granted" && ph.get_explicit_consent_status() !== "granted") {
    ph.opt_in_capturing({ captureEventName: null });
  }
  posthog = ph;
  return ph;
}

/* On page load: start PostHog only if a choice was made on an earlier visit */
export function initAnalytics() {
  const consent = getConsent();
  if (consent) void load(consent);
}

export async function setConsent(consent: Consent) {
  const previous = getConsent();
  try {
    localStorage.setItem(CHOICE_KEY, consent);
  } catch {
    /* Storage blocked: the choice applies to this page view only */
  }
  if (previous === consent) return;

  if (!posthog) {
    await load(consent);
    return;
  }
  if (consent === "granted") {
    posthog.opt_in_capturing({ captureEventName: null });
  } else {
    /* Deletes PostHog's cookies; the reload starts it again in cookieless mode */
    posthog.opt_out_capturing();
    window.location.reload();
  }
}
