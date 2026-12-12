import { lazy, Suspense } from "react";
import { Link } from "react-router";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Droplets,
  Leaf,
  Sparkles,
  Stethoscope,
  HeartPulse,
  User,
  ArrowRight,
} from "lucide-react";
import { TiltCard } from "./TiltCard";
import PanchakarmaDetox from "../../assets/panchakarma-detox.webp";
import HerbalTreatments from "../../assets/herbal-treatments.webp";
import TherapeuticMassages from "../../assets/therapeutic-massages.webp";
import ChronicDiseaseManagement from "../../assets/chronic-disease-management.webp";
import StressAndAnxietyRelief from "../../assets/stress-and-anxiety-relief.webp";
import DietManagement from "../../assets/diet-management.webp";
import { SERVICE_NAV } from "../config/serviceNav";
import { ds } from "../designSystem";

const SectionLightThreeBackground = lazy(() =>
  import("./SectionLightThreeBackground").then((m) => ({
    default: m.SectionLightThreeBackground,
  })),
);

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

export function Services() {
  const prefersReducedMotion = useReducedMotion();
  const view = prefersReducedMotion
    ? undefined
    : ({ once: true, amount: 0.25 } as const);

  const services = [
    {
      icon: Droplets,
      title: "Panchakarma & Detox",
      description:
        "Classical Kerala cleansing for deep detox and natural recovery.",
      image: PanchakarmaDetox,
      iconClass: "bg-brand text-white",
      glowColor: "rgba(21, 128, 61, 0.4)",
      to: "/panchakarma",
    },
    {
      icon: Leaf,
      title: "Herbal Treatments",
      description:
        "Custom herbal formulations matched to your constitution.",
      image: HerbalTreatments,
      iconClass: "bg-brand-strong text-white",
      glowColor: "rgba(20, 83, 45, 0.4)",
      to: "/treatments",
    },
    {
      icon: Sparkles,
      title: "Therapeutic Massages",
      description:
        "Abhyanga, Shirodhara, and traditional therapeutic bodywork.",
      image: TherapeuticMassages,
      iconClass: "bg-accent-strong text-white",
      glowColor: "rgba(180, 83, 9, 0.4)",
      to: "/ayurvedic-massage",
    },
    {
      icon: Stethoscope,
      title: "Pain Management",
      description:
        "Ayurvedic care for joints, arthritis, and chronic pain.",
      image: ChronicDiseaseManagement,
      iconClass: "bg-brand text-white",
      glowColor: "rgba(21, 128, 61, 0.4)",
      to: "/knee-pain-treatment",
    },
    {
      icon: HeartPulse,
      title: "Stress Relief",
      description:
        "Therapies for anxiety, rest, and emotional balance.",
      image: StressAndAnxietyRelief,
      iconClass: "bg-accent-strong text-white",
      glowColor: "rgba(180, 83, 9, 0.4)",
      to: "/shirodhara",
    },
    {
      icon: User,
      title: "Ayurvedic Consultation",
      description:
        "In-clinic or online assessment with Dr. Harsita Devi J.K.",
      image: DietManagement,
      iconClass: "bg-brand-deep text-white",
      glowColor: "rgba(21, 128, 61, 0.4)",
      to: "/doctor",
    },
  ];

  const panelShell =
    "relative z-10 flex min-h-[100svh] scroll-mt-24 flex-col justify-center py-16 sm:py-20 md:py-24";

  return (
    <div className="relative overflow-hidden bg-transparent">
      <Suspense fallback={null}>
        <SectionLightThreeBackground />
      </Suspense>

      <section id="services" className={panelShell}>
        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className={ds.sectionIntro}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={view}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className={ds.badge}>
              <Sparkles size={16} />
              <span>Our Services</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className={ds.h2}>
              Comprehensive{" "}
              <span className={ds.h2Accent}>Ayurvedic Care</span>
            </motion.h2>
            <motion.p variants={fadeUp} className={ds.lead}>
              Panchakarma, massage, pain care, and consultations in Medavakkam,
              Chennai — natural healing tailored to your needs.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid gap-8 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-10"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={view}
            variants={stagger}
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={cardIn}
                className="h-full"
              >
                <TiltCard
                  maxTilt={16}
                  scale={1.07}
                  glowColor={service.glowColor}
                  className="h-full cursor-pointer rounded-3xl"
                >
                  <Link
                    to={service.to}
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-border/40 bg-white shadow-[0_12px_32px_-20px_rgba(21,128,61,0.2)] transition-colors duration-300 hover:border-brand/40"
                  >
                    <div className="relative aspect-[2/1] overflow-hidden sm:aspect-[5/3]">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${service.iconClass}`}
                        >
                          <service.icon size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-body-heading text-lg font-semibold text-ink transition-colors group-hover:text-brand">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                            {service.description}
                          </p>
                        </div>
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-brand">
                        Learn more
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="treatments" className={panelShell}>
        <div className="container relative z-10 mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-center px-4 sm:px-6">
          <motion.div
            className={ds.sectionIntro}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={view}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className={ds.badgeAccent}>
              <Leaf size={16} className="text-accent-strong" />
              <span className="font-semibold">Targeted Care</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className={ds.h2}>
              Specialized{" "}
              <span className={ds.h2Accent}>Ayurvedic Treatments</span>
            </motion.h2>
            <motion.p variants={fadeUp} className={ds.lead}>
              Targeted Ayurvedic care in Medavakkam, Chennai — book a
              consultation for your specific health concern
            </motion.p>
          </motion.div>

          <motion.div
            className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={stagger}
          >
            {SERVICE_NAV.map((page, index) => (
              <motion.div key={page.slug} variants={cardIn}>
                <Link
                  to={`/${page.slug}`}
                  className="group relative flex h-full cursor-pointer items-start gap-4 overflow-hidden rounded-3xl border border-brand-border/45 bg-white/80 p-5 shadow-[0_14px_36px_-22px_rgba(21,128,61,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/35 hover:bg-white hover:shadow-[0_22px_48px_-20px_rgba(21,128,61,0.35)]"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-md ${
                      index % 2 === 0
                        ? "bg-gradient-to-br from-brand to-brand-strong"
                        : "bg-gradient-to-br from-accent to-accent-strong"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0 flex-1 pr-1">
                    <h3 className="font-body-heading text-base font-semibold text-ink transition-colors group-hover:text-brand sm:text-lg">
                      {page.label}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-ink-muted">
                      {page.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 shrink-0 text-brand/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand"
                    size={20}
                  />
                  <span
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100 ${
                      index % 2 === 0
                        ? "from-brand to-brand-strong"
                        : "from-accent to-accent-strong"
                    }`}
                  />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
