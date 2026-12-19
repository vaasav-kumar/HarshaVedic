import { motion, useScroll, useTransform } from "motion/react";

/**
 * Fixed backdrop for the Doctor page: a forest ground that deepens as you scroll,
 * slow gold light, and a mandala of fine lines that turns with the page.
 * It stays put while the sections move over it.
 */
export function DoctorBackdrop({ reduce }: { reduce: boolean }) {
  const { scrollYProgress } = useScroll();

  const ground = useTransform(
    scrollYProgress,
    [0, 0.45, 0.8, 1],
    ["#061a12", "#0b2a1c", "#10261b", "#061a12"],
  );
  const orbX = useTransform(scrollYProgress, [0, 1], ["-12%", "28%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const orbX2 = useTransform(scrollYProgress, [0, 1], ["14%", "-22%"]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.25]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: reduce ? "#061a12" : ground }}
      />

      <motion.div
        className="absolute -top-[18vmax] -left-[10vmax] h-[60vmax] w-[60vmax] rounded-full bg-lux-gold/20 blur-[110px]"
        style={reduce ? undefined : { x: orbX, y: orbY }}
      />
      <motion.div
        className="absolute -right-[12vmax] -bottom-[24vmax] h-[64vmax] w-[64vmax] rounded-full bg-brand/30 blur-[120px]"
        style={reduce ? undefined : { x: orbX2 }}
      />

      <motion.svg
        viewBox="-200 -200 400 400"
        className="absolute top-1/2 left-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
        style={reduce ? undefined : { rotate: spin, scale: mandalaScale }}
        fill="none"
        stroke="#e8d5a3"
        strokeWidth="0.6"
      >
        {[60, 92, 126, 160, 190].map((r) => (
          <circle key={r} cx="0" cy="0" r={r} />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-96"
            rx="22"
            ry="72"
            transform={`rotate(${i * 22.5})`}
          />
        ))}
      </motion.svg>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(6,26,18,0.85)_100%)]" />
    </div>
  );
}
