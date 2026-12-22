"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

declare global {
  interface Window {
    beTracker?: { t: (options: { hash: string }) => void };
  }
}

const metricoolHash = "9fcfe1421720c29a492015c80ae442e0";

export function MetricoolAnalytics() {
  const pathname = usePathname();
  const lastTrackedUrl = useRef<string | null>(null);

  const trackPageView = useCallback(() => {
    if (!pathname || !window.beTracker) return;
    const url = window.location.href;
    if (lastTrackedUrl.current === url) return;

    window.beTracker.t({ hash: metricoolHash });
    lastTrackedUrl.current = url;
  }, [pathname]);

  useEffect(() => {
    trackPageView();
  }, [trackPageView]);

  return (
    <Script
      id="metricool-tracker"
      src="https://tracker.metricool.com/resources/be.js"
      strategy="afterInteractive"
      onReady={trackPageView}
    />
  );
}
