import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ExternalLink, Quote, Star } from "lucide-react";
import AvatarMale from "../../assets/avatar-male.png";
import AvatarFemale from "../../assets/avatar-female.png";
import { GOOGLE_MAPS_LISTING_URL, GOOGLE_REVIEW_URL } from "../config/seo";
import { TESTIMONIALS } from "../config/testimonials";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import { PrimaryButton } from "./PrimaryButton";
import { ds } from "../designSystem";

/** Official Google Maps / review star yellow */
const GOOGLE_STAR = "#FBBC04";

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

const view = { once: true, amount: 0.25 } as const;

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={16}
          aria-hidden
          style={
            i < rating
              ? { fill: GOOGLE_STAR, color: GOOGLE_STAR }
              : { fill: "#E8EAED", color: "#E8EAED" }
          }
        />
      ))}
    </div>
  );
}

/**
 * Classic male / female avatar silhouettes — blue gradient (man),
 * maroon gradient (woman) via CSS mask over the pictogram.
 */
function GenderFace({
  gender,
}: {
  gender: "female" | "male";
}) {
  const label = gender === "female" ? "Woman" : "Man";
  const src = gender === "female" ? AvatarFemale : AvatarMale;
  const isFemale = gender === "female";

  return (
    <span
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-sm ${
        isFemale
          ? "border-[#9f1239]/25 bg-[#fff1f2]"
          : "border-[#1d4ed8]/25 bg-[#eff6ff]"
      }`}
      role="img"
      aria-label={label}
      title={label}
    >
      <span
        className="block h-7 w-7"
        style={{
          backgroundImage: isFemale
            ? "linear-gradient(145deg, #fb7185 0%, #be123c 48%, #7f1d1d 100%)"
            : "linear-gradient(145deg, #60a5fa 0%, #2563eb 48%, #1e3a8a 100%)",
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
        aria-hidden
      />
    </span>
  );
}

export function Testimonials() {
  const hasQuotes = TESTIMONIALS.length > 0;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-hidden bg-transparent py-16 sm:py-20 md:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="pointer-events-none absolute bottom-10 right-6 z-[1] hidden opacity-80 md:block lg:right-14">
        <LeafDoctorDoodle
          character="kapha"
          float
          className="w-24 rotate-3 lg:w-28"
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
          <div className="absolute -top-4 left-0 hidden sm:block md:left-8 lg:left-24">
            <LeafDoctorDoodle character="vata" className="w-16 md:w-20" />
          </div>
          <motion.div variants={fadeUp} className={ds.badge}>
            <Quote size={16} />
            <span>Patient Feedback</span>
          </motion.div>
          <motion.h2
            id="testimonials-heading"
            variants={fadeUp}
            className={ds.h2}
          >
            What Our <span className={ds.h2Accent}>Patients Say</span>
          </motion.h2>
          <motion.p variants={fadeUp} className={ds.lead}>
            Real experiences from people who visited Harsha Vedic in Medavakkam
            — or share yours after a consultation.
          </motion.p>
        </motion.div>

        {hasQuotes && (
          <motion.div
            className="mx-auto mb-10 grid max-w-5xl gap-6 md:grid-cols-2"
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={stagger}
          >
            {TESTIMONIALS.map((item) => (
              <motion.figure
                key={`${item.author}-${item.quote.slice(0, 24)}`}
                variants={cardIn}
                className={`${ds.panelSolid} flex flex-col gap-4 p-6 transition-shadow hover:shadow-[0_20px_44px_-22px_rgba(21,128,61,0.28)]`}
              >
                <Stars rating={item.rating ?? 5} />
                <blockquote className="flex-1 leading-relaxed text-ink-muted">
                  “{item.quote}”
                </blockquote>
                <figcaption>
                  <p className="font-body-heading inline-flex items-center gap-2 font-semibold text-ink">
                    <GenderFace gender={item.gender} />
                    {item.author}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        )}

        <motion.div
          className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={view}
          variants={fadeUp}
        >
          <PrimaryButton
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 min-h-12 px-8 py-0 text-base"
          >
            Write a review
            <ExternalLink size={16} />
          </PrimaryButton>
          <a
            href={GOOGLE_MAPS_LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${ds.btnOutline} h-12 min-h-12 px-8 py-0`}
          >
            View our listing
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
