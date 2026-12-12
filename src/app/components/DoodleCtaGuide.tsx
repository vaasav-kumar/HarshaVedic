import leafDoctorPng from "../../assets/leaf-doctor-doodle.png";

type DoodleCtaGuideProps = {
  children: React.ReactNode;
  className?: string;
};

/** Optional CTA guide with a light static doodle (not used on the critical path). */
export function DoodleCtaGuide({ children, className = "" }: DoodleCtaGuideProps) {
  return (
    <div className={`relative ${className}`}>
      <img
        src={leafDoctorPng}
        alt=""
        width={128}
        height={114}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-2 -top-10 w-16 select-none opacity-90 sm:w-20"
        aria-hidden
      />
      {children}
    </div>
  );
}
