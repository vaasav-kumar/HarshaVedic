import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import heroAtmosphere from "../../assets/clinic-treatment-room.webp";
import { trackEvent } from "../analytics";
import { BUSINESS } from "../config/seo";
import { HeroConsultationMedia } from "./HeroConsultationMedia";
import { MagneticButton } from "./MagneticButton";
import { PrimaryButton } from "./PrimaryButton";

const HeroThreeBackground = lazy(() =>
  import("./HeroThreeBackground").then((m) => ({
    default: m.HeroThreeBackground,
  })),
);

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [showThree, setShowThree] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    setShowThree(!prefersReducedMotion);
  }, [prefersReducedMotion]);

  // Resting 3/4 view — pointer adds extra tilt on top
  const restTiltX = 10;
  const restTiltY = -20;
  const tiltXValue = useMotionValue(restTiltX);
  const tiltYValue = useMotionValue(restTiltY);
  const tiltX = useSpring(tiltXValue, { stiffness: 140, damping: 18 });
  const tiltY = useSpring(tiltYValue, { stiffness: 140, damping: 18 });
  const parallaxX = useSpring(0, { stiffness: 90, damping: 22 });
  const parallaxY = useSpring(0, { stiffness: 90, damping: 22 });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltYValue.set(restTiltY + px * 22);
    tiltXValue.set(restTiltX - py * 16);
    parallaxX.set(px * 24);
    parallaxY.set(py * 16);
  };

  const onPointerLeave = () => {
    tiltXValue.set(restTiltX);
    tiltYValue.set(restTiltY);
    parallaxX.set(0);
    parallaxY.set(0);
  };

  const t = prefersReducedMotion ? { duration: 0 } : { duration: 1, ease };

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-lux-night text-lux-ivory"
    >
      {/* Full-bleed atmosphere */}
      <motion.div
        className="absolute inset-0 z-0"
        style={
          prefersReducedMotion
            ? undefined
            : { x: parallaxX, y: parallaxY, scale: 1.08 }
        }
      >
        <img
          src={heroAtmosphere}
          alt=""
          className="h-full w-full object-cover object-[center_35%]"
          decoding="async"
          fetchPriority="high"
        />
      </motion.div>

      {/* Cinematic veil — open, not boxed */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-lux-night/88 via-lux-forest/65 to-lux-night/40" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_78%_30%,rgba(198,163,90,0.22)_0%,transparent_52%)]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-lux-night/90 via-transparent to-lux-night/35" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[55%] bg-gradient-to-r from-lux-night/70 via-lux-night/25 to-transparent" />

      {showThree ? (
        <Suspense fallback={null}>
          <HeroThreeBackground />
        </Suspense>
      ) : null}

      {/* Soft readability wash only — keeps glass luxury, no solid card */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[3] w-[50%] bg-gradient-to-r from-lux-night/45 via-transparent to-transparent" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 py-24 md:py-28 lg:pl-10 xl:pl-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          <div className="lg:col-span-7 xl:col-span-7 space-y-5 md:space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...t, delay: 0.05 }}
              className="flex items-center gap-4"
            >
              <span
                className="h-px w-12 bg-gradient-to-r from-lux-gold to-transparent"
                aria-hidden
              />
              <p className="font-body-heading text-[11px] sm:text-xs tracking-[0.35em] uppercase text-lux-gold-bright [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
                Ayurveda · Medavakkam · Chennai
              </p>
            </motion.div>

            {/* Plain h1 — no opacity:0 animation (LCP element must paint immediately) */}
            <h1 className="font-heading text-[clamp(2.75rem,7.5vw,5.75rem)] leading-[0.94] tracking-tight text-white pr-[0.08em] [text-shadow:0_4px_28px_rgba(0,0,0,0.75)]">
              Harsha Vedic
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...t, delay: 0.24 }}
              className="font-minimal text-xl sm:text-2xl md:text-[1.85rem] text-lux-gold-bright leading-[1.65] max-w-xl [text-shadow:0_3px_18px_rgba(0,0,0,0.8)]"
            >
              Where Kerala tradition meets refined care.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...t, delay: 0.34 }}
              className="font-body text-base sm:text-lg text-white leading-relaxed max-w-md [text-shadow:0_2px_14px_rgba(0,0,0,0.85)]"
            >
              Panchakarma, pulse diagnosis, and personalised healing with{" "}
              <span className="text-lux-gold-bright font-medium">
                Dr. Harsita Devi J.K.
              </span>{" "}
              — in the clinic or online, on your terms.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...t, delay: 0.44 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <PrimaryButton
                onClick={() => {
                  trackEvent("cta_click", {
                    action: "book",
                    source: "hero",
                  });
                  scrollTo("consultation");
                }}
              >
                Reserve a consultation
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </PrimaryButton>

              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_click", {
                    action: "whatsapp",
                    source: "hero",
                  })
                }
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#128C7E] px-8 py-4 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(18,140,126,0.55)] transition hover:bg-[#0f7a6e] sm:hidden"
              >
                WhatsApp us
              </a>

              <MagneticButton
                strength={0.18}
                onClick={() => scrollTo("prakriti")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 px-9 py-4 text-base font-semibold text-white backdrop-blur-xl transition-colors hover:border-lux-gold/70 hover:bg-white/15"
              >
                Discover your Prakriti
              </MagneticButton>
            </motion.div>

            <motion.ul
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...t, delay: 0.58 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]"
            >
              <li>In clinic &amp; online</li>
              <li className="text-lux-gold" aria-hidden>
                ◆
              </li>
              <li>Mon–Sat · 10AM - 8:30PM</li>
              <li className="text-lux-gold" aria-hidden>
                ◆
              </li>
              <li>Chennai</li>
            </motion.ul>
          </div>

          {/* Phone — layered 3D device with pointer tilt */}
          <motion.div
            className="lg:col-span-5 xl:col-span-5 relative flex justify-center lg:justify-end lg:pl-2 xl:pl-4 [perspective:1400px]"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 56, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...t, delay: 0.3, duration: 1.15 }}
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px]">
              <div
                className="pointer-events-none absolute -inset-14 rounded-full bg-[radial-gradient(circle,rgba(198,163,90,0.4)_0%,transparent_65%)] blur-2xl"
                aria-hidden
              />

              <motion.div
                style={{
                  rotateX: prefersReducedMotion ? restTiltX : tiltX,
                  rotateY: prefersReducedMotion ? restTiltY : tiltY,
                  transformPerspective: 1400,
                }}
                animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: {
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
                className="relative will-change-transform [transform-style:preserve-3d]"
              >
                {/* Device thickness / side edge */}
                <div
                  aria-hidden
                  className="absolute inset-y-2 -right-2 w-3 rounded-r-[1.6rem] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-950 [transform:translateZ(-12px)_rotateY(8deg)] opacity-90"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-3 -bottom-3 h-4 rounded-[100%] bg-black/50 blur-md [transform:translateZ(-18px)]"
                />

                {/* Front face */}
                <div className="relative [transform:translateZ(18px)]">
                  <div className="absolute -inset-[1px] rounded-[2.2rem] bg-gradient-to-br from-lux-gold-bright via-lux-gold/50 to-zinc-700/40 opacity-90" />
                  <div className="relative overflow-hidden rounded-[2rem] border border-lux-gold/35 bg-white shadow-[20px_40px_80px_-20px_rgba(0,0,0,0.85),-8px_10px_30px_-12px_rgba(198,163,90,0.25)]">
                    <HeroConsultationMedia
                      alt="Doctor and patient consultation chat with Dr. Harsita at Harsha Vedic"
                      className="block h-auto w-full"
                    />
                    {/* Light specular sheen — keep chat readable */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.04)_18%,transparent_38%)]" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...t, delay: 0.7 }}
                className="mt-8 text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
              >
                <p className="font-body-heading text-sm text-white">
                  Dr. Harsita Devi J.K.
                </p>
                <p className="mt-1 text-[10px] tracking-[0.28em] uppercase text-lux-gold-bright">
                  Ayurvedic Physician
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
