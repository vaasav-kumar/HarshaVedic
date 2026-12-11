import type { ReactNode } from "react";
import leafDoctorWavePointGif from "../../assets/leaf-doctor-wave-point.gif";

type DoodleCtaGuideProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Mascot stands to the left of a CTA and loops: face forward → look/point → hold → forward.
 */
export function DoodleCtaGuide({ children, className = "" }: DoodleCtaGuideProps) {
  return (
    <div
      className={`relative inline-flex flex-row items-end gap-2 sm:gap-3 ${className}`}
    >
      <img
        src={leafDoctorWavePointGif}
        alt=""
        width={160}
        height={160}
        decoding="async"
        loading="eager"
        draggable={false}
        aria-hidden="true"
        className="w-16 sm:w-20 h-auto object-contain shrink-0 select-none pointer-events-none"
      />
      <div className="min-w-0 flex-1 sm:flex-initial">{children}</div>
    </div>
  );
}
