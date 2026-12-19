import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

export type StackItem = { key: string; eyebrow: string; title: string };

/**
 * Stacked cards: each card sticks to the top and the next one slides over it,
 * while the card underneath eases back. Ivory cards read against the forest ground.
 */
export function StackedCards({
  heading,
  items,
  reduce,
}: {
  heading: string;
  items: readonly StackItem[];
  reduce: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  if (reduce) {
    return (
      <section className="relative px-4 py-24 sm:px-6">
        <h2 className="font-heading mx-auto mb-12 max-w-4xl text-4xl font-bold md:text-6xl">
          {heading}
        </h2>
        <div className="mx-auto grid max-w-4xl gap-5">
          {items.map((item) => (
            <div key={item.key} className="rounded-[28px] bg-lux-ivory p-8 text-lux-night">
              <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">{item.eyebrow}</p>
              <h3 className="font-heading text-3xl font-bold">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative" style={{ height: `${items.length * 90 + 30}svh` }}>
      {items.map((item, i) => (
        <div key={item.key} className="sticky top-0 flex h-[100svh] items-center justify-center px-4 sm:px-6">
          <StackCard index={i} total={items.length} progress={scrollYProgress}>
            <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-brand uppercase">{heading} · {item.eyebrow}</p>
            <h2 className="font-heading text-3xl leading-[1.1] font-bold text-lux-night md:text-5xl">
              {item.title}
            </h2>
          </StackCard>
        </div>
      ))}
    </section>
  );
}

function StackCard({
  index,
  total,
  progress,
  children,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const w = 1 / total;
  // Full size while it is the front card, easing back once the next card arrives.
  const scale = useTransform(progress, [index * w, (index + 1) * w], [1, 0.92], { clamp: true });
  return (
    <motion.div
      style={{ scale }}
      className="relative w-full max-w-4xl overflow-hidden rounded-[28px] bg-lux-ivory p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] md:p-14"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-lux-gold/30 blur-3xl" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
