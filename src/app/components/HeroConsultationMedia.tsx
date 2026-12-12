import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import posterSrc from "../../assets/hero-consultation-poster.webp";
import animatedSrc from "../../assets/hero-consultation.webp";

type HeroConsultationMediaProps = {
  alt: string;
  className?: string;
};

/**
 * LCP-friendly phone media: tiny WebP poster first, animated WebP only when
 * visible and the browser is idle (skipped when reduced motion is preferred).
 */
export function HeroConsultationMedia({
  alt,
  className = "block h-auto w-full",
}: HeroConsultationMediaProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState(posterSrc);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    let idleId = 0;
    let cancelled = false;

    const loadAnimated = () => {
      if (cancelled) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (!cancelled) setSrc(animatedSrc);
      };
      img.src = animatedSrc;
    };

    const schedule = () => {
      const ric = window.requestIdleCallback;
      if (typeof ric === "function") {
        idleId = ric(() => loadAnimated(), { timeout: 2500 });
      } else {
        idleId = window.setTimeout(loadAnimated, 900) as unknown as number;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        schedule();
      },
      { rootMargin: "120px" },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      width={360}
      height={640}
      decoding="async"
      fetchPriority="low"
    />
  );
}
