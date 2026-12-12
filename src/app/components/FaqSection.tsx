import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { FAQ_ITEMS } from "../config/seo";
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

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease },
  },
};

const view = { once: true, amount: 0.25 } as const;

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent py-16 sm:py-20 md:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="pointer-events-none absolute top-16 left-4 hidden opacity-80 md:block lg:left-12">
        <LeafDoctorDoodle
          character="vata"
          float
          className="w-20 -rotate-12 lg:w-28"
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <motion.div
          className={`relative ${ds.sectionIntro}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={view}
          variants={stagger}
        >
          <div className="absolute -top-2 right-0 hidden sm:block md:right-4 lg:right-24">
            <LeafDoctorDoodle character="bottle" className="w-16 md:w-20" />
          </div>
          <motion.div variants={fadeUp} className={ds.badge}>
            <HelpCircle size={16} className="text-brand" />
            <span className="font-semibold">Common Questions</span>
          </motion.div>
          <motion.h2
            id="faq-heading"
            variants={fadeUp}
            className={ds.h2}
          >
            Frequently Asked{" "}
            <span className={ds.h2Accent}>Questions</span>
          </motion.h2>
          <motion.p variants={fadeUp} className={ds.lead}>
            Everything you need to know about Ayurvedic care at Harsha Vedic,
            your Ayurvedic clinic in Medavakkam, Chennai
          </motion.p>
        </motion.div>

        <motion.div
          className="mx-auto max-w-3xl"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <motion.div key={index} variants={cardIn}>
                <AccordionItem
                  value={`faq-${index}`}
                  className="rounded-2xl border border-brand-border/50 bg-white/80 px-5 shadow-sm backdrop-blur-sm"
                >
                  <AccordionTrigger className="py-5 text-left font-semibold text-ink hover:text-brand hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 leading-relaxed text-ink-muted">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
