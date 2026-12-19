import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export const scrollEase = [0.22, 1, 0.36, 1] as const;

/** A headline line that rises out of a mask. Static under reduced motion. */
export function MaskLine({
  children,
  delay,
  reduce,
  tight = false,
}: {
  children: ReactNode;
  delay: number;
  reduce: boolean;
  tight?: boolean;
}) {
  return (
    <span className={`block overflow-hidden pr-[0.14em] -mr-[0.14em] ${tight ? "pb-[0.02em]" : "pb-[0.08em]"}`}>
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease: scrollEase }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Fades and lifts an element in once it enters view. Static under reduced motion. */
export function Reveal({
  children,
  reduce,
  view,
  delay = 0,
}: {
  children: ReactNode;
  reduce: boolean;
  view: { once: boolean; amount: number } | undefined;
  delay?: number;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.8, delay, ease: scrollEase }}
    >
      {children}
    </motion.div>
  );
}

/** Looping word band whose travel is set by scroll. */
export function Ticker({
  words,
  reduce,
  tone = "dark",
}: {
  words: readonly string[];
  reduce: boolean;
  tone?: "dark" | "light" | "warm";
}) {
  const light = tone === "light";
  const warm = tone === "warm";
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden border-y py-12 ${light ? "border-brand-border" : warm ? "border-amber-900/20" : "border-lux-gold/20"}`}>
      <motion.div className="flex w-max items-center whitespace-nowrap" style={reduce ? undefined : { x }}>
        {[...words, ...words].map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center">
            <span className={`font-heading px-8 text-[clamp(3rem,8vw,7rem)] leading-none font-bold text-transparent uppercase ${light ? "[-webkit-text-stroke:1px_rgba(21,128,61,0.6)]" : warm ? "[-webkit-text-stroke:1px_rgba(120,53,15,0.6)]" : "[-webkit-text-stroke:1px_rgba(232,213,163,0.55)]"}`}>
              {word}
            </span>
            <span className={warm ? "text-amber-700" : light ? "text-accent" : "text-lux-gold-bright"} aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
