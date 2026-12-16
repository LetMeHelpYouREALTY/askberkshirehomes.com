/**
 * Load Calendly widget assets once, on demand (avoids render-blocking CSS on initial paint).
 */
let loadPromise: Promise<void> | null = null;

export function loadCalendly(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (window.Calendly) {
    return Promise.resolve();
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-calendly-assets="true"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      link.setAttribute("data-calendly-assets", "true");
      document.head.appendChild(link);
    }

    const existing = document.querySelector(
      'script[data-calendly-assets="true"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.setAttribute("data-calendly-assets", "true");
    script.onload = () => {
      window.dispatchEvent(new Event("calendly-loaded"));
      resolve();
    };
    script.onerror = () => reject(new Error("Calendly script failed to load"));
    document.head.appendChild(script);
  });

  return loadPromise;
}
