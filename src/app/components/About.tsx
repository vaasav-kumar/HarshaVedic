import { Link } from "react-router";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  Award,
  GraduationCap,
  Heart,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { DOCTOR_CREDENTIALS } from "../config/seo";
import { DoctorIdCard } from "./DoctorIdCard";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import { ds } from "../designSystem";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease },
  },
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease },
  },
};

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const view = prefersReducedMotion
    ? undefined
    : ({ once: true, amount: 0.2 } as const);

  const features = [
    {
      icon: GraduationCap,
      title: "Physician Consultation",
      description:
        "Care is planned by Dr. Harsita Devi J.K. after an in-person or online consultation",
      color: "from-brand to-brand-strong",
    },
    {
      icon: Heart,
      title: "Holistic Approach",
      description: "Complete mind, body, and spirit wellness solutions",
      color: "from-accent to-accent-strong",
    },
    {
      icon: Award,
      title: "Individual Assessment",
      description:
        "Each plan follows a consultation and a Prakriti assessment",
      color: "from-brand-strong to-lux-forest",
    },
    {
      icon: Users,
      title: "Patient-Centric",
      description: "Personalized care tailored to your unique constitution",
      color: "from-accent-strong to-accent-deep",
    },
  ];

  return (
    <section
      id="about"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent py-16 sm:py-20 md:py-24"
    >
      <div className="pointer-events-none absolute top-6 left-4 z-20 hidden sm:block md:top-10 md:left-8 lg:top-12 lg:left-12">
        <LeafDoctorDoodle character="bottle" float className="w-20 md:w-24" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div
            className="relative flex justify-center md:justify-start"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={view}
            variants={fadeLeft}
          >
            <DoctorIdCard />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={view}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className={ds.badge}>
              <Sparkles size={16} className="text-brand" />
              <span className="font-semibold">About Dr. Harsita Devi J.K.</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className={ds.h2}>
              Your Ayurveda Doctor in Medavakkam for{" "}
              <span className={ds.h2Accent}>Natural Healing</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed text-ink-muted md:text-lg"
            >
              At Harsha Vedic, our Ayurvedic clinic in Medavakkam, Chennai, we
              combine ancient Ayurvedic wisdom with modern understanding. We
              serve patients from Tambaram, Pallikaranai, Velachery,
              Perumbakkam, and surrounding areas with authentic Kerala
              Panchakarma, detox therapy, pain management, women's health care,
              and stress relief — addressing the root cause of health issues,
              not just symptoms.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="leading-relaxed text-ink-muted"
            >
              Led by{" "}
              <span className="font-semibold text-brand">
                Dr. Harsita Devi J.K., BAMS, DNHE
              </span>
              , Founder &amp; Ayurveda Physician in Medavakkam (Reg. No.{" "}
              {DOCTOR_CREDENTIALS.registrationNumber},{" "}
              {DOCTOR_CREDENTIALS.registrationBody}), we provide personalized
              treatment plans based on your unique body constitution (Prakriti).
              She trained at {DOCTOR_CREDENTIALS.college} (
              {DOCTOR_CREDENTIALS.years}). Whether you visit our Medavakkam
              clinic or book an Ayurvedic consultation online, you receive the
              same quality of care and attention.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Button asChild variant="outline" className={ds.btnOutline}>
                <Link to="/doctor">
                  Meet your Ayurveda doctor
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="grid gap-6 pt-4 sm:grid-cols-2"
              variants={stagger}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={cardIn}
                  className="group relative"
                >
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} opacity-15 blur transition group-hover:opacity-25`}
                  />
                  <div
                    className={`relative ${ds.panelSolid} p-5 transition-all hover:-translate-y-1 hover:shadow-[0_20px_44px_-22px_rgba(21,128,61,0.28)]`}
                  >
                    <div
                      className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.color} shadow-md`}
                    >
                      <feature.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-body-heading mb-2 font-semibold text-ink">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-ink-muted">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
