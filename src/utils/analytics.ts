import type { PostHog } from "posthog-js";

/*
 * Analytics with consent (described on /privacy):
 * - no choice yet: PostHog is not even downloaded, so nothing is sent or stored
 * - accepted: PostHog with cookies, click tracking (autocapture, heatmaps) and session recording;
 *   everything typed into form fields is masked in recordings
 * - declined: cookieless page view counting only ("on_reject" mode; needs cookieless mode switched on in the
 *   PostHog project settings, otherwise PostHog drops these events)
 * The choice itself is remembered in localStorage under CHOICE_KEY.
 */

export type Consent = "granted" | "denied";

const CHOICE_KEY = "mm-analytics-consent";
const KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;

/* Only switched on after someone accepts */
const CONSENTED = {
  autocapture: true,
  capture_heatmaps: true,
  capture_dead_clicks: true,
  disable_session_recording: false,
};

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
    autocapture: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    disable_session_recording: true,
    session_recording: { maskAllInputs: true },
    ...(consent === "granted" ? CONSENTED : {}),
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
    posthog.set_config(CONSENTED);
  } else {
    /* Deletes PostHog's cookies and stops the recording; click tracking can't be switched off mid-page, so reload */
    posthog.opt_out_capturing();
    window.location.reload();
  }
}
