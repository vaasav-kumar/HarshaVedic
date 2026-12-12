import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Soft colorful backdrop for light sections — CSS orbs only (no Three.js).
 * Animations pause when off-screen so scrolling stays smooth.
 */
export function SectionLightBackground({
  className = "",
}: {
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(Boolean(entry?.isIntersecting)),
      { rootMargin: "40px", threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const play = active && !prefersReducedMotion;

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ animationPlayState: play ? "running" : "paused" }}
      >
        <div
          className="absolute left-[-8%] top-[12%] h-[42vmin] w-[42vmin] animate-section-orb-a rounded-full bg-brand/25 blur-3xl"
          style={{ animationPlayState: play ? "running" : "paused" }}
        />
        <div
          className="absolute right-[-6%] top-[18%] h-[48vmin] w-[48vmin] animate-section-orb-b rounded-full bg-lux-gold/35 blur-3xl"
          style={{ animationPlayState: play ? "running" : "paused" }}
        />
        <div
          className="absolute bottom-[8%] left-[18%] h-[36vmin] w-[36vmin] animate-section-orb-c rounded-full bg-brand-muted/40 blur-3xl"
          style={{ animationPlayState: play ? "running" : "paused" }}
        />
        <div
          className="absolute bottom-[14%] right-[16%] h-[30vmin] w-[30vmin] animate-section-orb-d rounded-full bg-accent-soft/50 blur-3xl"
          style={{ animationPlayState: play ? "running" : "paused" }}
        />
        <div
          className="absolute left-[40%] top-[40%] h-[24vmin] w-[24vmin] animate-section-orb-e rounded-full bg-lux-gold-bright/30 blur-3xl"
          style={{ animationPlayState: play ? "running" : "paused" }}
        />
      </div>
    </div>
  );
}
