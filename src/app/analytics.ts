import { track as vercelTrack } from "@vercel/analytics";

const FIREBASE_VERSION = "12.12.0";

const firebaseConfig = {
  apiKey: "AIzaSyChVfU7SO4y7fiu1colHQvKlTDv4OPkVzg",
  authDomain: "harshavedic-c0f7c.firebaseapp.com",
  projectId: "harshavedic-c0f7c",
  storageBucket: "harshavedic-c0f7c.firebasestorage.app",
  messagingSenderId: "837589964615",
  appId: "1:837589964615:web:04e6da89362c3b45a69e62",
  measurementId: "G-LP7M2X30F4",
};

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type FirebaseLogEvent = (
  analytics: unknown,
  eventName: string,
  params?: AnalyticsParams,
) => void;

type QueuedEvent = { name: string; params?: AnalyticsParams };

let firebaseReady = false;
let firebaseAnalytics: unknown = null;
let firebaseLogEvent: FirebaseLogEvent | null = null;
const queue: QueuedEvent[] = [];

function flushQueue() {
  if (!firebaseReady || !firebaseLogEvent || !firebaseAnalytics) return;
  while (queue.length > 0) {
    const next = queue.shift();
    if (!next) break;
    try {
      firebaseLogEvent(firebaseAnalytics, next.name, next.params);
    } catch {
      // Ignore individual event failures.
    }
  }
}

function cleanParams(params?: AnalyticsParams) {
  if (!params) return undefined;
  const cleaned: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) cleaned[key] = value;
  }
  return Object.keys(cleaned).length > 0 ? cleaned : undefined;
}

/** Fire a custom event to Firebase + Vercel Analytics (non-blocking). */
export function trackEvent(name: string, params?: AnalyticsParams) {
  if (typeof window === "undefined") return;

  const cleaned = cleanParams(params);

  try {
    vercelTrack(name, cleaned);
  } catch {
    // Vercel Analytics is optional.
  }

  if (firebaseReady && firebaseLogEvent && firebaseAnalytics) {
    try {
      firebaseLogEvent(firebaseAnalytics, name, cleaned);
    } catch {
      // Ignore Firebase failures.
    }
    return;
  }

  queue.push({ name, params: cleaned });
}

/** Load analytics after the app mounts so CDN failures never block rendering. */
export function initAnalytics() {
  if (typeof window === "undefined") return;

  void (async () => {
    try {
      const [{ initializeApp }, { getAnalytics, logEvent }] = await Promise.all(
        [
          import(
            /* @vite-ignore */
            `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`
          ),
          import(
            /* @vite-ignore */
            `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-analytics.js`
          ),
        ],
      );

      const app = initializeApp(firebaseConfig);
      firebaseAnalytics = getAnalytics(app);
      firebaseLogEvent = logEvent as FirebaseLogEvent;
      firebaseReady = true;
      flushQueue();

      // Keep page_view Firebase-only; Vercel already auto-tracks pageviews.
      window.setTimeout(() => {
        try {
          firebaseLogEvent?.(firebaseAnalytics, "page_view", {
            page_path: window.location.pathname || "/",
          });
        } catch {
          // Ignore.
        }
      }, 3000);
    } catch {
      // Analytics is optional; ignore blocked CDN/network failures.
    }
  })();
}
