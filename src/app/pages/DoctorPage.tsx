import { useRef } from "react";
import { Link } from "react-router";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  GraduationCap,
  HelpCircle,
  MapPin,
  Phone,
  Sparkles,
  Award,
} from "lucide-react";
import Doctor from "../../assets/doctor-harsita-consultation.webp";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { OnlineConsultation } from "../components/OnlineConsultation";
import { SeoHead } from "../components/SeoHead";
import { DoctorStructuredData } from "../components/DoctorStructuredData";
import { Testimonials } from "../components/Testimonials";
import { FaqStructuredData } from "../components/FaqStructuredData";
import { DoctorIdCard } from "../components/DoctorIdCard";
import { DoctorBackdrop } from "../components/doctor-scroll/DoctorBackdrop";
import { MaskLine, Reveal, Ticker } from "../components/doctor-scroll/ScrollPrimitives";
import { HorizontalStory } from "../components/doctor-scroll/HorizontalStory";
import { StackedCards } from "../components/doctor-scroll/StackedCards";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  BUSINESS,
  DOCTOR_CREDENTIALS,
  FORMATTED_ADDRESS,
  SITE_NAME,
} from "../config/seo";
import { DOCTOR_PAGE } from "../config/doctorPage";

const ease = [0.22, 1, 0.36, 1] as const;
const TICKER = ["Kerala Panchakarma", "Prakriti", "Agni", "Abhyanga", "Shirodhara", "Medavakkam"];

/** Split the H1 so the second half can rise as its own line. */
const [H1_FIRST, H1_REST] = (() => {
  const i = DOCTOR_PAGE.h1.indexOf(" in ");
  return i === -1 ? [DOCTOR_PAGE.h1, ""] : [DOCTOR_PAGE.h1.slice(0, i), DOCTOR_PAGE.h1.slice(i + 1)];
})();

export function DoctorPage() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-lux-night text-lux-ivory">
      <SeoHead
        title={DOCTOR_PAGE.title}
        description={DOCTOR_PAGE.metaDescription}
        keywords={DOCTOR_PAGE.keywords}
        path={DOCTOR_PAGE.path}
      />
      <DoctorStructuredData />
      <DoctorBackdrop reduce={reduce} />
            <FaqStructuredData path={DOCTOR_PAGE.path} faqs={DOCTOR_PAGE.faq} />
<Header />

      <main id="main-content" className="relative z-10 min-w-0">
        <Hero reduce={reduce} />

        <HorizontalStory
          id="areas"
          heading="Areas of Care"
          reduce={reduce}
          items={DOCTOR_PAGE.focusAreas.map((area) => ({
            key: area.name,
            eyebrow: "Areas of care",
            title: area.name,
            body: area.description,
            href: area.href,
          }))}
        />

        <DoctorChapter reduce={reduce} />

        <Ticker words={TICKER} reduce={reduce} />

        <StackedCards
          heading="Consultation Approach"
          reduce={reduce}
          items={DOCTOR_PAGE.approach.map((item, i) => ({
            key: item,
            eyebrow: `Step ${String(i + 1).padStart(2, "0")}`,
            title: item,
          }))}
        />

        <WhyChoose reduce={reduce} />

        <div className="relative bg-surface">
          <Testimonials />
        </div>
        <FaqChapter reduce={reduce} />

        <section className="relative bg-lux-ivory text-ink">
          <OnlineConsultation />
        </section>

        <Closing reduce={reduce} />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}

function Hero({ reduce }: { reduce: boolean }) {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 700], [0, -120]);
  const imageY = useTransform(scrollY, [0, 900], [0, -60]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6">
      <div className="container relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.div className="space-y-7" style={reduce ? undefined : { y: textY, opacity: fade }}>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex items-center gap-4 text-xs font-semibold tracking-[0.35em] text-lux-gold-bright uppercase"
          >
            <span className="h-px w-12 bg-gradient-to-r from-lux-gold to-transparent" aria-hidden />
            Ayurveda Physician · Medavakkam
          </motion.p>

          <h1 className="font-heading text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[0.95] font-bold tracking-tight">
            <MaskLine reduce={reduce} delay={0.1}>{H1_FIRST}</MaskLine>
            {H1_REST ? (
              <MaskLine reduce={reduce} delay={0.24}>
                <span className="font-minimal font-normal italic text-lux-gold-bright">in</span>{" "}
                {H1_REST.slice(3)}
              </MaskLine>
            ) : null}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="font-body max-w-xl text-lg leading-relaxed text-lux-ivory/80 md:text-xl"
          >
            {DOCTOR_PAGE.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#consultation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lux-gold px-8 py-4 font-semibold text-lux-night shadow-[0_20px_50px_-16px_rgba(198,163,90,0.75)] transition-colors hover:bg-lux-gold-bright"
            >
              Book Consultation
              <ArrowRight size={18} />
            </a>
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-lux-ivory/40 px-8 py-4 font-semibold text-lux-ivory transition-colors hover:bg-lux-ivory hover:text-lux-night"
            >
              <Phone size={18} />
              Call {BUSINESS.phone.replace("+91-", "")}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-md"
          style={reduce ? undefined : { y: imageY }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] border border-lux-gold/30 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]">
            <img
              src={Doctor}
              alt={`${BUSINESS.doctor}, Ayurveda doctor in Medavakkam at Harsha Vedic`}
              className="absolute inset-0 h-full w-full object-cover object-center"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <span className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full border border-lux-gold/40 bg-lux-night/80 px-4 py-2 text-sm font-semibold text-lux-gold-bright backdrop-blur">
            <Sparkles size={14} /> {BUSINESS.doctor}
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function DoctorChapter({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotateY = useTransform(scrollYProgress, [0, 1], [-28, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const view = reduce ? undefined : ({ once: true, amount: 0.25 } as const);

  return (
    <section ref={ref} className="relative px-4 py-32 sm:px-6">
      <div className="container mx-auto grid max-w-6xl items-start gap-16 md:grid-cols-2">
        <motion.div
          className="flex justify-center md:sticky md:top-32"
          style={reduce ? undefined : { rotateY, y: lift, transformPerspective: 1400 }}
        >
          <DoctorIdCard />
        </motion.div>

        <div className="space-y-7">
          <Reveal reduce={reduce} view={view}>
            <p className="text-xs font-semibold tracking-[0.3em] text-lux-gold-bright uppercase">
              About the doctor
            </p>
          </Reveal>
          <Reveal reduce={reduce} view={view} delay={0.05}>
            <h2 className="font-heading text-4xl leading-[1.05] font-bold md:text-6xl">
              About <span className="font-minimal font-normal italic text-lux-gold-bright">{BUSINESS.doctor}</span>
            </h2>
          </Reveal>
          <Reveal reduce={reduce} view={view} delay={0.12}>
            <p className="font-body text-lg leading-relaxed text-lux-ivory/80">{DOCTOR_PAGE.overview}</p>
          </Reveal>

          <Reveal reduce={reduce} view={view} delay={0.18}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-lux-gold/25 bg-white/5 p-6">
                <div className="mb-3 flex items-center gap-2 font-semibold text-lux-gold-bright">
                  <GraduationCap size={20} /> Degrees
                </div>
                <ul className="space-y-2 text-sm text-lux-ivory/80">
                  {DOCTOR_CREDENTIALS.degrees.map((degree) => (
                    <li key={degree.name}>
                      <span className="font-medium text-lux-ivory">{degree.name}</span> — {degree.fullName}
                      {"note" in degree && degree.note ? ` (${degree.note})` : ""}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] border border-lux-gold/25 bg-white/5 p-6">
                <div className="mb-3 flex items-center gap-2 font-semibold text-lux-gold-bright">
                  <Award size={20} /> Education & registration
                </div>
                <p className="text-sm text-lux-ivory/80">
                  {DOCTOR_CREDENTIALS.college} ({DOCTOR_CREDENTIALS.years})
                </p>
                <p className="mt-2 text-sm text-lux-ivory/80">
                  {DOCTOR_CREDENTIALS.registrationBody} — Reg. No. {DOCTOR_CREDENTIALS.registrationNumber}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function WhyChoose({ reduce }: { reduce: boolean }) {
  const view = reduce ? undefined : ({ once: true, amount: 0.2 } as const);
  return (
    <section className="relative px-4 py-32 sm:px-6">
      <div className="container mx-auto max-w-4xl">
        <Reveal reduce={reduce} view={view}>
          <p className="mb-4 text-center text-xs font-semibold tracking-[0.3em] text-lux-gold-bright uppercase">
            Why consult at {SITE_NAME}
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {DOCTOR_PAGE.whyChoose.map((item, i) => (
            <Reveal key={item} reduce={reduce} view={view} delay={i * 0.08}>
              <div className="flex h-full items-start gap-3 rounded-[24px] border border-lux-gold/20 bg-white/5 p-6">
                <CheckCircle className="mt-0.5 shrink-0 text-lux-gold-bright" size={20} />
                <span className="text-lux-ivory/85">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-lux-ivory/70">
          <MapPin size={18} className="text-lux-gold-bright" />
          {FORMATTED_ADDRESS}
        </p>
      </div>
    </section>
  );
}

function FaqChapter({ reduce }: { reduce: boolean }) {
  const view = reduce ? undefined : ({ once: true, amount: 0.2 } as const);
  return (
    <section aria-labelledby="doctor-faq-heading" className="relative px-4 py-32 sm:px-6">
      <div className="container mx-auto max-w-3xl">
        <Reveal reduce={reduce} view={view}>
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-lux-gold/40 bg-white/10 px-4 py-2 text-sm font-semibold text-lux-gold-bright">
              <HelpCircle size={16} /> Common Questions
            </span>
            <h2 id="doctor-faq-heading" className="font-heading text-4xl font-bold md:text-6xl">
              Frequently asked <span className="font-minimal font-normal italic text-lux-gold-bright">questions</span>
            </h2>
          </div>
        </Reveal>
        <Accordion type="single" collapsible className="space-y-3">
          {DOCTOR_PAGE.faq.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`faq-${i}`}
              className="rounded-2xl border border-lux-gold/20 bg-white/5 px-5"
            >
              <AccordionTrigger className="py-5 text-left font-semibold text-lux-ivory hover:text-lux-gold-bright hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 leading-relaxed text-lux-ivory/70">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Closing({ reduce }: { reduce: boolean }) {
  const view = reduce ? undefined : ({ once: true, amount: 0.4 } as const);
  return (
    <section className="relative px-4 py-40 text-center sm:px-6">
      <Reveal reduce={reduce} view={view}>
        <h2 className="font-heading mx-auto max-w-4xl text-5xl leading-[1] font-bold md:text-7xl">
          Begin with a <span className="font-minimal font-normal italic text-lux-gold-bright">conversation</span>.
        </h2>
      </Reveal>
      <Reveal reduce={reduce} view={view} delay={0.2}>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#consultation"
            className="rounded-full bg-lux-gold px-9 py-4 font-semibold text-lux-night shadow-[0_20px_50px_-16px_rgba(198,163,90,0.75)] transition-colors hover:bg-lux-gold-bright"
          >
            Book Consultation
          </a>
          <Link
            to="/treatments"
            className="rounded-full border border-lux-ivory/40 px-9 py-4 font-semibold text-lux-ivory transition-colors hover:bg-lux-ivory hover:text-lux-night"
          >
            View treatments
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
