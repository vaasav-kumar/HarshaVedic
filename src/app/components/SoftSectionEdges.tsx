/**
 * Corner-only light blurs — no full-width washes (those create hard seams).
 * Backgrounds emerge into brand-mist / accent-mist / ivory / soft.
 */
export function SoftSectionEdges({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden ${className}`}
      aria-hidden
    >
      {/* Top corners */}
      <div className="absolute -top-36 -left-[18%] h-[28rem] w-[28rem] rounded-full bg-brand-mist blur-[80px]" />
      <div className="absolute -top-28 -right-[16%] h-96 w-96 rounded-full bg-accent-mist blur-[72px]" />
      <div className="absolute top-8 left-[20%] h-52 w-64 rounded-full bg-lux-ivory blur-[56px]" />
      <div className="absolute top-12 right-[24%] h-44 w-56 rounded-full bg-brand-soft/80 blur-[52px]" />

      {/* Mid-page breathe — keeps long bands from reading as flat slabs */}
      <div className="absolute top-[28%] -left-[10%] h-72 w-72 rounded-full bg-accent-mist/70 blur-[64px]" />
      <div className="absolute top-[48%] -right-[12%] h-80 w-80 rounded-full bg-brand-mist/80 blur-[68px]" />
      <div className="absolute top-[62%] left-[30%] h-56 w-64 rounded-full bg-lux-ivory/90 blur-[56px]" />

      {/* Bottom corners */}
      <div className="absolute -bottom-36 left-[2%] h-[28rem] w-[28rem] rounded-full bg-brand-soft blur-[80px]" />
      <div className="absolute -bottom-28 right-[4%] h-96 w-96 rounded-full bg-accent-mist blur-[72px]" />
      <div className="absolute bottom-10 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-brand-mist blur-[56px]" />
      <div className="absolute bottom-16 right-1/3 h-40 w-52 rounded-full bg-lux-ivory blur-[48px]" />
    </div>
  );
}
