import { useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

export type StoryItem = {
  key: string;
  eyebrow: string;
  title: string;
  body: string;
  href?: string;
};

export type StoryTone = "dark" | "light" | "warm";

const TONE = {
  dark: {
    title: "text-lux-ivory",
    body: "text-lux-ivory/80",
    eyebrow: "text-lux-gold-bright",
    watermark: "[-webkit-text-stroke:1px_rgba(232,213,163,0.22)]",
    rail: "bg-lux-ivory/15",
    fill: "bg-lux-gold-bright",
    link: "text-lux-gold-bright",
    card: "border-lux-gold/25 bg-white/5 text-lux-ivory",
    cardBody: "text-lux-ivory/80",
  },
  light: {
    title: "text-ink",
    body: "text-ink-muted",
    eyebrow: "text-brand",
    watermark: "[-webkit-text-stroke:1px_rgba(21,128,61,0.2)]",
    rail: "bg-brand-border",
    fill: "bg-brand",
    link: "text-brand",
    card: "border-brand-border/50 bg-white/85 text-ink shadow-[0_16px_40px_-24px_rgba(21,128,61,0.28)]",
    cardBody: "text-ink-muted",
  },
  warm: {
    title: "text-amber-950",
    body: "text-amber-950/75",
    eyebrow: "text-amber-800",
    watermark: "[-webkit-text-stroke:1px_rgba(120,53,15,0.22)]",
    rail: "bg-amber-900/20",
    fill: "bg-amber-800",
    link: "text-amber-800",
    card: "border-amber-900/15 bg-white/80 text-amber-950 shadow-[0_16px_40px_-22px_rgba(92,52,20,0.35)]",
    cardBody: "text-amber-950/75",
  },
} as const;

/**
 * Pinned horizontal story. The page scrolls down and the panels slide across.
 * With reduced motion the same panels stack vertically, with no pinning.
 */
export function HorizontalStory({
  id,
  heading,
  items,
  reduce,
  tone = "dark",
}: {
  id: string;
  heading: string;
  items: readonly StoryItem[];
  reduce: boolean;
  tone?: StoryTone;
}) {
  const t = TONE[tone];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const n = items.length;
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((n - 1) / n) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (reduce) {
    return (
      <section id={id} className="relative px-4 py-24 sm:px-6">
        <h2 className={`font-heading mx-auto mb-12 max-w-5xl text-4xl font-bold md:text-6xl ${t.title}`}>
          {heading}
        </h2>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {items.map((item) => (
            <StoryCard key={item.key} item={item} t={t} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id={id} className="relative" style={{ height: `${n * 60 + 40}svh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div
          className="flex h-full will-change-transform"
          style={{ x, width: `${n * 100}vw` }}
        >
          {items.map((item, i) => (
            <div
              key={item.key}
              className="relative flex h-full w-[100vw] shrink-0 items-center px-6 sm:px-12 md:px-24"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute right-6 bottom-10 font-heading text-[clamp(160px,34vw,420px)] leading-none font-bold text-transparent md:right-16 ${t.watermark}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative max-w-xl">
                <p className={`mb-5 text-xs font-semibold tracking-[0.3em] uppercase ${t.eyebrow}`}>
                  {item.eyebrow}
                </p>
                <h2 className={`font-heading mb-5 text-4xl leading-[1.02] font-bold md:text-6xl ${t.title}`}>
                  {item.title}
                </h2>
                <p className={`font-body text-lg leading-relaxed md:text-xl ${t.body}`}>
                  {item.body}
                </p>
                {item.href ? (
                  <Link
                    to={item.href}
                    className={`group mt-8 inline-flex items-center gap-2 font-semibold ${t.link}`}
                  >
                    Explore
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : null}
              </div>
            </div>
          ))}
        </motion.div>

        <div className={`absolute inset-x-6 bottom-8 h-px sm:inset-x-12 md:inset-x-24 ${t.rail}`}>
          <motion.span className={`block h-px origin-left ${t.fill}`} style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  );
}

function StoryCard({ item, t }: { item: StoryItem; t: (typeof TONE)[StoryTone] }) {
  return (
    <div className={`rounded-[28px] border p-8 backdrop-blur-sm ${t.card}`}>
      <p className={`mb-4 text-xs font-semibold tracking-[0.3em] uppercase ${t.eyebrow}`}>
        {item.eyebrow}
      </p>
      <h3 className={`font-heading mb-3 text-3xl font-bold ${t.title}`}>{item.title}</h3>
      <p className={`font-body ${t.cardBody}`}>{item.body}</p>
      {item.href ? (
        <Link to={item.href} className={`mt-5 inline-flex items-center gap-2 font-semibold ${t.link}`}>
          Explore <ArrowRight size={16} />
        </Link>
      ) : null}
    </div>
  );
}
