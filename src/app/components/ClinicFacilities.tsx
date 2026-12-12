import type { ReactNode } from "react";
import {
  Building2,
  MapPin,
  Droplets,
  Users,
  HeartPulse,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DoodleUnderline } from "./DoodleUnderline";
import ClinicTreatmentRoom from "../../assets/clinic-treatment-room.webp";
import ClinicExterior from "../../assets/clinic-exterior.webp";
import ClinicSteamTherapy from "../../assets/clinic-steam-therapy.webp";
import { ClinicRibbon } from "./ClinicRibbon";
import { GOOGLE_MAPS_LISTING_URL } from "../config/seo";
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

const highlights: {
  icon: typeof Droplets;
  title: string;
  body: ReactNode;
  tone: string;
}[] = [
  {
    icon: Droplets,
    title: "Classical Kerala therapies",
    body: "Warm herbal oils, Shirodhara, and supervised Panchakarma matched to your Prakriti.",
    tone: "bg-brand text-white",
  },
  {
    icon: Users,
    title: "Easy for South Chennai",
    body: (
      <>
        Patients from{" "}
        <DoodleUnderline>
          Tambaram, Pallikaranai, Velachery, Perumbakkam
        </DoodleUnderline>{" "}
        visit for in-person care.
      </>
    ),
    tone: "bg-accent-strong text-white",
  },
  {
    icon: HeartPulse,
    title: "Care from start to aftercare",
    body: "Detox, joint relief, or follow-ups after online consults — guided by Dr. Harsita.",
    tone: "bg-brand-strong text-white",
  },
];

export function ClinicFacilities() {
  return (
    <section
      id="clinic"
      className="relative flex min-h-[100svh] scroll-mt-24 flex-col justify-center overflow-x-clip bg-transparent py-10 pb-0 sm:py-12 sm:pb-0 md:py-14 md:pb-0"
    >
      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 text-center md:mb-8">
          <div className={ds.badge}>
            <Building2 size={16} />
            <span>Our Clinic</span>
          </div>
          <h2 className={`${ds.h2} mb-2`}>
            Visit Our <span className={ds.h2Accent}>Wellness Centre</span>
          </h2>
          <p className={`${ds.lead} max-w-2xl`}>
            A calm Ayurvedic space on Velachery Main Road, Medavakkam — built
            for authentic care by Dr. Harsita Devi J.K.
          </p>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-3 sm:gap-4 md:mb-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className={`${ds.panelSolid} flex gap-3 p-4 sm:flex-col sm:gap-3 sm:p-5`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
              >
                <item.icon size={18} />
              </span>
              <div className="min-w-0">
                <h3 className="font-body-heading text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-ink-muted">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {photos.map((photo) => (
            <figure
              key={photo.label}
              className="group relative overflow-hidden rounded-2xl border border-brand-border/40 shadow-[0_12px_32px_-18px_rgba(21,128,61,0.25)]"
            >
              <div className="aspect-[5/4] overflow-hidden sm:aspect-[4/3]">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lux-night/80 via-lux-night/35 to-transparent px-3 pb-3 pt-10">
                <span className="font-body-heading text-sm font-semibold text-white">
                  {photo.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={GOOGLE_MAPS_LISTING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex cursor-pointer items-start justify-center gap-2 text-center text-xs text-ink-muted transition-colors hover:text-brand sm:items-center sm:text-sm"
        >
          <MapPin size={16} className="mt-0.5 shrink-0 text-brand sm:mt-0" />
          <span className="underline decoration-brand/35 underline-offset-4 hover:decoration-brand">
            Plot no 4, shop no 7, 1st floor, Velachery Main Road, Medavakkam,
            Chennai – 600100
          </span>
        </a>
      </div>

      <ClinicRibbon />
    </section>
  );
}
