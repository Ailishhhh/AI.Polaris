"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { POSTHOG_KEY, POSTHOG_HOST, analyticsEnabled } from "@/lib/analytics";

/** Captures a $pageview on every client-side route change. */
function PageviewTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (!analyticsEnabled) return;
    posthog.capture("$pageview", {
      $current_url: window.location.href,
      path: pathname,
    });
  }, [pathname]);
  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!analyticsEnabled || posthog.__loaded) return;
    posthog.init(POSTHOG_KEY as string, {
      api_host: POSTHOG_HOST,
      capture_pageview: false, // we track pageviews manually (SPA routing)
      capture_pageleave: true,
      autocapture: true, // auto-track clicks, inputs, etc.
      person_profiles: "identified_only",
    });
  }, []);

  if (!analyticsEnabled) return <>{children}</>;

  return (
    <PHProvider client={posthog}>
      <PageviewTracker />
      {children}
    </PHProvider>
  );
}
