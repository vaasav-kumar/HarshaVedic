import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Building2, MapPin } from "lucide-react";
import ClinicTreatmentRoom from "../../assets/clinic-treatment-room.jpg";
import ClinicExterior from "../../assets/clinic-exterior.jpg";
import ClinicSteamTherapy from "../../assets/clinic-steam-therapy.jpg";
import { ds } from "../designSystem";

const photos = [
  {
    src: ClinicTreatmentRoom,
    alt: "Panchakarma treatment room with Shirodhara setup at Harsha Vedic Medavakkam",
    label: "Panchakarma & Shirodhara",
  },
  {
    src: ClinicExterior,
    alt: "Harsha Vedic Ayurveda Clinic & Wellness Center exterior in Medavakkam, Chennai",
    label: "Our Clinic Exterior",
  },
  {
    src: ClinicSteamTherapy,
    alt: "Herbal steam therapy cabinet at Harsha Vedic Ayurveda clinic",
    label: "Herbal Steam Therapy",
  },
];

export function ClinicFacilities() {
  return (
    <section id="clinic" className={ds.sectionIvory}>
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className={ds.sectionIntro}>
          <div className={ds.badge}>
            <Building2 size={16} className="text-brand" />
            <span className="font-semibold">Our Clinic</span>
          </div>
          <h2 className={ds.h2}>
            Visit Our{" "}
            <span className={ds.h2Accent}>Wellness Centre</span>
          </h2>
          <p className={ds.lead}>
            A calm, fully equipped Ayurvedic space on Velachery Main Road,
            Medavakkam — from dedicated Panchakarma and Shirodhara rooms to
            herbal steam therapy, designed for authentic care by Dr. Harsita
            Devi J.K.
          </p>
        </div>

        <div
          className={`${ds.panel} mx-auto mb-10 max-w-3xl space-y-4 px-6 py-8 text-base leading-relaxed text-ink-muted md:mb-12`}
        >
          <p>
            Our treatment rooms are prepared for classical Kerala therapies:
            warm herbal oil applications, Shirodhara for nervous-system calm,
            and supervised Panchakarma protocols tailored to your Prakriti. The
            herbal steam cabinet supports Swedana after oleation, helping open
            channels and prepare the body for deeper cleansing when indicated.
          </p>
          <p>
            Patients from Tambaram, Pallikaranai, Velachery, Perumbakkam, and
            across South Chennai visit for in-person consultations and therapy
            courses. The clinic is easy to reach by road, with a quiet setting
            suited to rest between sessions. Hygiene, fresh linen, and
            physician-supervised procedures are standard for every visit.
          </p>
          <p>
            Whether you are beginning a multi-day detox, seeking relief from
            joint or cervical pain, or continuing follow-up care after an online
            consultation, the Medavakkam wellness centre is set up for
            comfortable, authentic Ayurvedic treatment from assessment through
            aftercare guidance.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:gap-8 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.label}
              className="group relative overflow-hidden rounded-3xl border border-brand-border/40 shadow-[0_16px_40px_-24px_rgba(21,128,61,0.28)] transition-all duration-500 hover:shadow-[0_24px_48px_-20px_rgba(21,128,61,0.35)]"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lux-night/80 via-lux-night/40 to-transparent px-4 pb-4 pt-12">
                <span className="font-body-heading text-sm font-semibold text-white sm:text-base">
                  {photo.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-ink-muted sm:text-base md:mt-10">
          <MapPin size={18} className="shrink-0 text-brand" />
          <span>
            Harsha Vedic Ayurveda Clinic &amp; Wellness Center, Plot no 4, shop
            no 7, 1st floor, Velachery Main Road, Medavakkam, Chennai – 600100
          </span>
        </p>
      </div>
    </section>
  );
}
