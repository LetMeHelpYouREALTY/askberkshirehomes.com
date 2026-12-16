"use client";

import { useEffect } from "react";
import { applyIframeTitles } from "@/lib/iframe-a11y";

type WidgetTrackerFn = ((...args: unknown[]) => void) & {
  q?: unknown[][];
  ds?: number;
};

declare global {
  interface Window {
    widgetTracker?: WidgetTrackerFn;
    WidgetTrackerObject?: string;
  }
}

function ensureWidgetTrackerQueue(): void {
  const key = "widgetTracker";
  window.WidgetTrackerObject = key;
  if (!window.widgetTracker) {
    const stub: WidgetTrackerFn = (...args: unknown[]) => {
      (stub.q = stub.q || []).push(args);
    };
    stub.ds = Date.now();
    window.widgetTracker = stub;
  }
}

function loadWidgetTracker(): void {
  if (typeof document === "undefined") return;
  if (document.querySelector('script[data-widgetbe="true"]')) return;

  ensureWidgetTrackerQueue();

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://widgetbe.com/agent";
  script.setAttribute("data-widgetbe", "true");
  script.onload = () => {
    window.widgetTracker?.("create", "WT-XQHVYQWW");
    window.widgetTracker?.("send", "pageview");
  };
  const first = document.getElementsByTagName("script")[0];
  if (first?.parentNode) {
    first.parentNode.insertBefore(script, first);
  } else {
    document.head.appendChild(script);
  }
}

/**
 * Deferred third-party scripts + live DOM fixes for iframe titles (Calendly, RealScout, maps).
 */
export default function ClientEnhancements() {
  useEffect(() => {
    applyIframeTitles();

    const observer = new MutationObserver(() => {
      applyIframeTitles();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src"],
    });

    const scheduleTracker = () => {
      const run = () => loadWidgetTracker();
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(run, { timeout: 5000 });
      } else {
        setTimeout(run, 3000);
      }
    };

    const onFirstInteraction = () => {
      loadWidgetTracker();
    };

    scheduleTracker();
    window.addEventListener("pointerdown", onFirstInteraction, { once: true });
    window.addEventListener("keydown", onFirstInteraction, { once: true });
    window.addEventListener("scroll", onFirstInteraction, {
      once: true,
      passive: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
