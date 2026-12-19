import { motion, useScroll, useTransform } from "motion/react";

const SPOKES = 24;

/** Spoke endpoints for the wheel, computed once. */
const SPOKE_LINES = Array.from({ length: SPOKES }, (_, i) => {
  const a = (i * 360) / SPOKES - 90;
  const rad = (a * Math.PI) / 180;
  const r1 = 40;
  const r2 = 170;
  return {
    x1: Math.cos(rad) * r1,
    y1: Math.sin(rad) * r1,
    x2: Math.cos(rad) * r2,
    y2: Math.sin(rad) * r2,
    nx: Math.cos(rad) * 184,
    ny: Math.sin(rad) * 184,
  };
});

/**
 * Fixed backdrop for the warm theme: a yellow-to-ochre gradient with brown
 * edges, and a 24-spoke chakra that turns as you scroll. It stays behind the
 * page so the copy and cards move over it.
 */
export function ChakraBackdrop({ reduce }: { reduce: boolean }) {
  const { scrollYProgress } = useScroll();
  const spin = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(165deg,#ecfdf5_0%,#e6eecb_26%,#e8d5a3_58%,#c6a35a_100%)]"
    >
      {/* Brown vignette at the edges keeps the warm gradient grounded */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_42%,rgba(92,52,20,0.42)_100%)]" />
      <div className="absolute -top-[20vmax] -left-[12vmax] h-[60vmax] w-[60vmax] rounded-full bg-[#fff3c4]/70 blur-[110px]" />
      {/* Light mint wash in the lower-left keeps the hero copy area bright, not dark */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_95%,rgba(236,253,245,0.55)_0%,transparent_55%)]" />

      <motion.svg
        viewBox="-200 -200 400 400"
        className="absolute top-1/2 left-1/2 h-[118vmin] w-[118vmin] -translate-x-[38%] -translate-y-1/2 opacity-[0.34] md:-translate-x-[42%]"
        style={reduce ? undefined : { rotate: spin, y: drift }}
        fill="none"
        stroke="#6b3f17"
        strokeWidth="1.4"
      >
        <circle r="192" strokeWidth="2" />
        <circle r="176" />
        <circle r="120" strokeDasharray="2 6" />
        <circle r="40" strokeWidth="2.4" />
        {SPOKE_LINES.map((s, i) => (
          <line key={`spoke-${i}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth="2" />
        ))}
        {SPOKE_LINES.map((s, i) => (
          <circle key={`node-${i}`} cx={s.nx} cy={s.ny} r="5" fill="#6b3f17" stroke="none" />
        ))}
      </motion.svg>
    </div>
  );
}
