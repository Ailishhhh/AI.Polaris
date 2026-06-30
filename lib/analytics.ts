"use client";

import posthog from "posthog-js";

export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
export const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
export const analyticsEnabled = !!POSTHOG_KEY;

/** Capture a product event. No-ops safely when PostHog isn't configured. */
export function track(event: string, props?: Record<string, unknown>) {
  if (!analyticsEnabled) return;
  try {
    posthog.capture(event, props);
  } catch {
    /* ignore */
  }
}

/** Tie events to a known user (call after login/signup). */
export function identifyUser(id: string, props?: Record<string, unknown>) {
  if (!analyticsEnabled) return;
  try {
    posthog.identify(id, props);
  } catch {
    /* ignore */
  }
}

/** Clear identity (call on sign out). */
export function resetAnalytics() {
  if (!analyticsEnabled) return;
  try {
    posthog.reset();
  } catch {
    /* ignore */
  }
}
