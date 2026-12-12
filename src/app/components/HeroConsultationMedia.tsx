import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import posterSrc from "../../assets/hero-consultation-poster.webp";
import consultationGif from "../../assets/doctor-patient-panchakarma-conversation.gif";

type HeroConsultationMediaProps = {
  alt: string;
  className?: string;
};

/**
 * Luxury animated consultation GIF with a tiny WebP poster for LCP.
 * GIF loads only after the phone is visible and the browser is idle.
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

    const loadGif = () => {
      if (cancelled) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (!cancelled) setSrc(consultationGif);
      };
      img.src = consultationGif;
    };

    const schedule = () => {
      const ric = window.requestIdleCallback;
      if (typeof ric === "function") {
        idleId = ric(() => loadGif(), { timeout: 2800 });
      } else {
        idleId = window.setTimeout(loadGif, 1100) as unknown as number;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        schedule();
      },
      { rootMargin: "160px" },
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
      width={480}
      height={850}
      decoding="async"
      fetchPriority="low"
    />
  );
}
