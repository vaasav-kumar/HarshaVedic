import { ExternalLink, Quote, Star } from "lucide-react";
import { Button } from "./ui/button";
import { GOOGLE_MAPS_LISTING_URL, GOOGLE_REVIEW_URL } from "../config/seo";
import { TESTIMONIALS } from "../config/testimonials";
import { LeafDoctorDoodle } from "./LeafDoctorDoodle";

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={16}
          className={
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "text-gray-300 fill-gray-300"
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
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-green-50 via-white to-amber-50 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="hidden md:block absolute bottom-10 right-6 lg:right-14 opacity-80 pointer-events-none">
        <LeafDoctorDoodle
          character="kapha"
          float
          className="w-24 lg:w-28 rotate-3"
        />
      </div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 md:mb-14 relative">
          <div className="hidden sm:block absolute -top-4 left-0 md:left-8 lg:left-24">
            <LeafDoctorDoodle character="vata" className="w-16 md:w-20" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm mb-4 shadow-md">
            <Quote size={16} className="text-green-600" />
            <span className="font-semibold">Patient Feedback</span>
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Reviews from{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
              Google
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            See what patients say about care at Harsha Vedic in Medavakkam, or
            leave your own review after a visit.
          </p>
        </div>

        {hasQuotes && (
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-10">
            {TESTIMONIALS.map((item) => (
              <figure
                key={`${item.author}-${item.quote.slice(0, 24)}`}
                className="bg-white border border-green-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
              >
                <Stars rating={item.rating ?? 5} />
                <blockquote className="text-gray-700 leading-relaxed flex-1">
                  “{item.quote}”
                </blockquote>
                <figcaption>
                  <p className="font-body-heading font-semibold text-gray-900">
                    {item.author}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.sourceLabel ?? "Google review"}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            asChild
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg"
          >
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Write a Google review
              <ExternalLink className="ml-2" size={16} />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-green-600 text-green-700"
          >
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
