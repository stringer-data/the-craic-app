"use client";

import posthog from "posthog-js";

let initDone = false;

export function initPostHog() {
  if (initDone || typeof window === "undefined") return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  if (!key) return;
  posthog.init(key, {
    api_host: host,
    person_profiles: "identified_only",
    capture_pageview: true,
  });
  initDone = true;
}

export function capture(event: string, props?: Record<string, unknown>) {
  if (!initDone) initPostHog();
  if (!initDone) return;
  posthog.capture(event, props);
}

export function identify(userId: string, traits?: Record<string, unknown>) {
  initPostHog();
  if (!initDone) return;
  posthog.identify(userId, traits);
}
