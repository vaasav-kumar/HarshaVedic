import { lazy, Suspense, useEffect, useState } from "react";

const AssistantWidget = lazy(() =>
  import("./AssistantWidget").then((m) => ({ default: m.AssistantWidget })),
);

/** Mount chat widget only after idle/interaction — skips a JS request on first paint. */
export function DeferredAssistant() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      cleanup();
      setReady(true);
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerdown", start, { once: true, passive: true });
    window.addEventListener("keydown", start, { once: true });

    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      ric(() => start(), { timeout: 12000 });
    } else {
      window.setTimeout(start, 8000);
    }
    return cleanup;
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <AssistantWidget />
    </Suspense>
  );
}
