import { track as vercelTrack } from "@vercel/analytics";

const GA_MEASUREMENT_ID = "G-LP7M2X30F4";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type QueuedEvent = { name: string; params?: AnalyticsParams };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gtagReady = false;
const queue: QueuedEvent[] = [];

function cleanParams(params?: AnalyticsParams) {
  if (!params) return undefined;
  const cleaned: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) cleaned[key] = value;
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

function flushQueue() {
  if (!gtagReady || typeof window.gtag !== "function") return;
  while (queue.length > 0) {
    const next = queue.shift();
    if (!next) break;
    try {
      window.gtag("event", next.name, next.params);
    } catch {
      // Ignore individual event failures.
    }
  }
}

/** Fire a custom event to GA4 + Vercel Analytics (non-blocking). */
export function trackEvent(name: string, params?: AnalyticsParams) {
  if (typeof window === "undefined") return;

  const cleaned = cleanParams(params);

  try {
    vercelTrack(name, cleaned);
  } catch {
    // Vercel Analytics is optional.
  }

  if (gtagReady && typeof window.gtag === "function") {
    try {
      window.gtag("event", name, cleaned);
    } catch {
      // Ignore GA failures.
    }
    return;
  }

  queue.push({ name, params: cleaned });
}

function loadGtag() {
  if (typeof window === "undefined" || gtagReady) return;
  if (document.getElementById("ga4-gtag")) {
    gtagReady = true;
    flushQueue();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: true,
    anonymize_ip: true,
  });

  const script = document.createElement("script");
  script.id = "ga4-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.onload = () => {
    gtagReady = true;
    flushQueue();
  };
  document.head.appendChild(script);
}

/**
 * Load analytics after idle / first interaction so third-party JS never
 * blocks first paint. Uses minified gtag (passes minify audits) instead of
 * Firebase modular ESM.
 */
export function initAnalytics() {
  if (typeof window === "undefined") return;

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    cleanup();
    loadGtag();
  };

  const onInteract = () => start();
  const cleanup = () => {
    window.removeEventListener("pointerdown", onInteract);
    window.removeEventListener("keydown", onInteract);
    window.removeEventListener("scroll", onInteract);
  };

  window.addEventListener("pointerdown", onInteract, { once: true, passive: true });
  window.addEventListener("keydown", onInteract, { once: true });
  window.addEventListener("scroll", onInteract, { once: true, passive: true });

  const ric = window.requestIdleCallback;
  if (typeof ric === "function") {
    ric(() => start(), { timeout: 8000 });
  } else {
    window.setTimeout(start, 5000);
  }
}
