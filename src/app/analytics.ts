const FIREBASE_VERSION = "12.12.0";
const GA_MEASUREMENT_ID = "G-LP7M2X30F4";

const firebaseConfig = {
  apiKey: "AIzaSyChVfU7SO4y7fiu1colHQvKlTDv4OPkVzg",
  authDomain: "harshavedic-c0f7c.firebaseapp.com",
  projectId: "harshavedic-c0f7c",
  storageBucket: "harshavedic-c0f7c.firebasestorage.app",
  messagingSenderId: "837589964615",
  appId: "1:837589964615:web:04e6da89362c3b45a69e62",
  measurementId: GA_MEASUREMENT_ID,
};

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type FirebaseLogEvent = (
  analytics: unknown,
  eventName: string,
  params?: AnalyticsParams,
) => void;

type QueuedEvent = { name: string; params?: AnalyticsParams };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    va?: (...args: unknown[]) => void;
    vaq?: unknown[];
  }
}

let analyticsReady = false;
let firebaseAnalytics: unknown = null;
let firebaseLogEvent: FirebaseLogEvent | null = null;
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
  while (queue.length > 0) {
    const next = queue.shift();
    if (!next) break;
    dispatch(next.name, next.params);
  }
}

function dispatch(name: string, params?: AnalyticsParams) {
  try {
    window.va?.("event", { name, data: params });
  } catch {
    // Vercel optional
  }

  if (firebaseLogEvent && firebaseAnalytics) {
    try {
      firebaseLogEvent(firebaseAnalytics, name, params);
      return;
    } catch {
      // Fall through to gtag
    }
  }

  try {
    window.gtag?.("event", name, params);
  } catch {
    // GA optional
  }
}

/** Fire a custom event to Firebase / GA4 + Vercel (non-blocking). */
export function trackEvent(name: string, params?: AnalyticsParams) {
  if (typeof window === "undefined") return;
  const cleaned = cleanParams(params);
  if (!analyticsReady) {
    queue.push({ name, params: cleaned });
    return;
  }
  dispatch(name, cleaned);
}

function utmParams(): AnalyticsParams {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  return {
    utm_source: q.get("utm_source") || undefined,
    utm_medium: q.get("utm_medium") || undefined,
    utm_campaign: q.get("utm_campaign") || undefined,
  };
}

/** SPA page view for Realtime + engagement reports (includes UTM when present). */
export function trackPageView(path?: string) {
  if (typeof window === "undefined") return;
  const pagePath = path ?? (window.location.pathname || "/");
  const pageLocation = window.location.href;
  const pageTitle = document.title;
  const params: AnalyticsParams = {
    page_path: pagePath,
    page_location: pageLocation,
    page_title: pageTitle,
    ...utmParams(),
  };

  if (!analyticsReady) {
    queue.push({ name: "page_view", params });
    return;
  }

  try {
    window.gtag?.("event", "page_view", params);
  } catch {
    // ignore
  }

  if (firebaseLogEvent && firebaseAnalytics) {
    try {
      firebaseLogEvent(firebaseAnalytics, "page_view", params);
    } catch {
      // ignore
    }
  }
}

function loadVercelInsights() {
  if (document.getElementById("vercel-insights")) return;
  window.va =
    window.va ||
    function (...args: unknown[]) {
      (window.vaq = window.vaq || []).push(args);
    };
  const script = document.createElement("script");
  script.id = "vercel-insights";
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);
}

/**
 * Inject the official gtag stub as raw classic JS so the bundler cannot
 * rewrite `arguments` into a rest-array push (which GA silently ignores).
 * That rewrite is why Realtime showed 0 after the optimize pass.
 */
function loadGtag() {
  if (document.getElementById("ga4-gtag-inline")) return;

  const inline = document.createElement("script");
  inline.id = "ga4-gtag-inline";
  inline.textContent = [
    "window.dataLayer=window.dataLayer||[];",
    "function gtag(){dataLayer.push(arguments);}",
    "window.gtag=gtag;",
    "gtag('js',new Date());",
    `gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:true});`,
  ].join("");
  document.head.appendChild(inline);

  if (!document.getElementById("ga4-gtag")) {
    const script = document.createElement("script");
    script.id = "ga4-gtag";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

async function loadFirebaseAnalytics() {
  if (firebaseAnalytics) return;

  const [{ initializeApp }, { getAnalytics, logEvent, isSupported }] =
    await Promise.all([
      import(
        /* @vite-ignore */
        `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`
      ),
      import(
        /* @vite-ignore */
        `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-analytics.js`
      ),
    ]);

  const supported = await isSupported().catch(() => false);
  if (!supported) return;

  const app = initializeApp(firebaseConfig);
  firebaseAnalytics = getAnalytics(app);
  firebaseLogEvent = logEvent as FirebaseLogEvent;
}

/**
 * Load analytics after a short idle / first interaction.
 * gtag covers the GA4 Realtime dashboard; Firebase SDK layers on when CDN allows.
 */
export function initAnalytics() {
  if (typeof window === "undefined") return;

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    cleanup();
    loadVercelInsights();
    loadGtag();
    analyticsReady = true;
    flushQueue();
    void loadFirebaseAnalytics().catch(() => {
      // Firebase CDN optional — gtag already covers the same GA4 property.
    });
  };

  const onInteract = () => start();
  const cleanup = () => {
    window.removeEventListener("pointerdown", onInteract);
    window.removeEventListener("keydown", onInteract);
    window.removeEventListener("scroll", onInteract);
  };

  window.addEventListener("pointerdown", onInteract, {
    once: true,
    passive: true,
  });
  window.addEventListener("keydown", onInteract, { once: true });
  window.addEventListener("scroll", onInteract, { once: true, passive: true });

  const ric = window.requestIdleCallback;
  if (typeof ric === "function") {
    ric(() => start(), { timeout: 2000 });
  } else {
    window.setTimeout(start, 1200);
  }
}
