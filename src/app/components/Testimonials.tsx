import { ExternalLink, Quote, Star } from "lucide-react";
import { Button } from "./ui/button";
import { GOOGLE_MAPS_LISTING_URL, GOOGLE_REVIEW_URL } from "../config/seo";
import { TESTIMONIALS } from "../config/testimonials";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";
import { PrimaryButton } from "./PrimaryButton";
import { ds } from "../designSystem";

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={16}
          className={
            i < rating
              ? "fill-lux-gold text-lux-gold"
              : "fill-brand-border text-brand-border"
          }
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const hasQuotes = TESTIMONIALS.length > 0;

  return (
    <section
      id="testimonials"
      className={ds.sectionSoft}
      aria-labelledby="testimonials-heading"
    >
      <div className="pointer-events-none absolute bottom-10 right-6 hidden opacity-80 md:block lg:right-14">
        <LeafDoctorDoodle
          character="kapha"
          float
          className="w-24 rotate-3 lg:w-28"
        />
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className={`relative ${ds.sectionIntro}`}>
          <div className="absolute -top-4 left-0 hidden sm:block md:left-8 lg:left-24">
            <LeafDoctorDoodle character="vata" className="w-16 md:w-20" />
          </div>
          <div className={ds.badge}>
            <Quote size={16} className="text-brand" />
            <span className="font-semibold">Patient Feedback</span>
          </div>
          <h2 id="testimonials-heading" className={ds.h2}>
            Reviews from <span className={ds.h2Accent}>Google</span>
          </h2>
          <p className={ds.lead}>
            See what patients say about care at Harsha Vedic in Medavakkam, or
            leave your own review after a visit.
          </p>
        </div>

        {hasQuotes && (
          <div className="mx-auto mb-10 grid max-w-5xl gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <figure
                key={`${item.author}-${item.quote.slice(0, 24)}`}
                className={`${ds.panelSolid} flex flex-col gap-4 p-6 transition-shadow hover:shadow-[0_20px_44px_-22px_rgba(21,128,61,0.28)]`}
              >
                <Stars rating={item.rating ?? 5} />
                <blockquote className="flex-1 leading-relaxed text-ink-muted">
                  “{item.quote}”
                </blockquote>
                <figcaption>
                  <p className="font-body-heading font-semibold text-ink">
                    {item.author}
                  </p>
                  <p className="text-sm text-ink-subtle">
                    {item.sourceLabel ?? "Google review"}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryButton
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Write a Google review
            <ExternalLink size={16} />
          </PrimaryButton>
          <Button asChild variant="outline" className={ds.btnOutline}>
            <a
              href={GOOGLE_MAPS_LISTING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View our Google listing
              <ExternalLink className="ml-2" size={16} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
