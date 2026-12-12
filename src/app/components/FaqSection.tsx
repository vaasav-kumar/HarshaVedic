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

export function FaqSection() {
  return (
    <section
      id="faq"
      className={ds.sectionBlendCool}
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
        <div className={`relative ${ds.sectionIntro}`}>
          <div className="absolute -top-2 right-0 hidden sm:block md:right-4 lg:right-24">
            <LeafDoctorDoodle character="bottle" className="w-16 md:w-20" />
          </div>
          <div className={ds.badge}>
            <HelpCircle size={16} className="text-brand" />
            <span className="font-semibold">Common Questions</span>
          </div>
          <h2 id="faq-heading" className={ds.h2}>
            Frequently Asked{" "}
            <span className={ds.h2Accent}>Questions</span>
          </h2>
          <p className={ds.lead}>
            Everything you need to know about Ayurvedic care at Harsha Vedic,
            your Ayurvedic clinic in Medavakkam, Chennai
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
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
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
