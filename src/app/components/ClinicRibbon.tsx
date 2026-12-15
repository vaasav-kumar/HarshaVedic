import { SURROUNDING_AREAS } from "../config/seo";

/** Places served from the Medavakkam clinic — one shared ribbon tag. */
export const CLINIC_NEARBY_LOCATIONS = [
  "Medavakkam",
  ...SURROUNDING_AREAS,
  "Kovilambakkam",
] as const;

/** Signature therapies shown between location tags in the loop. */
export const CLINIC_RIBBON_THERAPIES = [
  "Panchakarma",
  "Shirodhara",
  "Abhyanga",
  "Joint Pain Care",
  "Women's Wellness",
  "Herbal Steam",
  "Stress Relief",
  "Diet Guidance",
  "Kerala Therapies",
  "Online Consult",
] as const;

type RibbonItem = { kind: "locations" } | { kind: "therapy"; label: string };

/** One locations tag, then therapies — track is duplicated for the loop. */
export const CLINIC_RIBBON_ITEMS: RibbonItem[] = [
  { kind: "locations" },
  ...CLINIC_RIBBON_THERAPIES.map((label) => ({
    kind: "therapy" as const,
    label,
  })),
];

function LocationsTag() {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand via-brand-strong to-lux-forest px-3.5 py-1.5 shadow-[0_8px_20px_-12px_rgba(21,128,61,0.55)] ring-1 ring-lux-gold/30 sm:gap-2.5 sm:px-4 sm:py-2">
      <span className="font-body-heading text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-lux-gold-bright sm:text-xs">
        Nearby Locations
      </span>
      {CLINIC_NEARBY_LOCATIONS.map((place) => (
        <span key={place} className="inline-flex items-center gap-2 sm:gap-2.5">
          <span
            className="text-[0.65rem] text-lux-gold-bright/80 sm:text-xs"
            aria-hidden
          >
            ✦
          </span>
          <span className="font-body-heading text-sm font-semibold tracking-wide text-lux-gold-bright sm:text-base">
            {place}
          </span>
        </span>
      ))}
    </span>
  );
}

function RibbonTrack({
  items,
  ariaHidden,
}: {
  items: readonly RibbonItem[];
  ariaHidden?: boolean;
}) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 px-4 sm:gap-10 sm:px-6"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item, index) => (
        <li
          key={
            item.kind === "locations"
              ? `locations-${index}`
              : `${item.label}-${index}`
          }
          className="flex shrink-0 items-center gap-8 sm:gap-10"
        >
          {item.kind === "locations" ? (
            <LocationsTag />
          ) : (
            <span className="whitespace-nowrap font-body-heading text-sm font-semibold tracking-wide text-white sm:text-base">
              {item.label}
            </span>
          )}
          <span className="text-xs text-lux-gold sm:text-sm" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Tilted lux ribbon — infinite left→right loop of nearby locations & therapies.
 * Edges feather into light DS colors so no hard separator sits under the bar.
 */
export function ClinicRibbon() {
  const items = CLINIC_RIBBON_ITEMS;

  return (
    <div
      className="relative z-10 mt-10 w-full pb-4 pt-2 sm:mt-12 sm:pb-6"
      aria-label="Nearby locations and therapies"
    >
      <div
        className="pointer-events-none absolute -left-[12%] top-0 h-40 w-56 rounded-full bg-brand-mist blur-[48px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-[10%] top-2 h-36 w-52 rounded-full bg-accent-mist blur-[44px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-6 left-[8%] h-44 w-64 rounded-full bg-lux-ivory blur-[52px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-8 right-[12%] h-48 w-60 rounded-full bg-brand-soft/90 blur-[56px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-[70%] -translate-x-1/2 bg-gradient-to-t from-surface via-brand-mist/50 to-transparent blur-md"
        aria-hidden
      />

      <div className="relative -mx-[4%] rotate-[-2.5deg]">
        <div
          className="overflow-hidden bg-lux-night"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <div className="flex w-max animate-marquee-ltr py-4 sm:py-5">
            <RibbonTrack items={items} />
            <RibbonTrack items={items} ariaHidden />
          </div>
        </div>
      </div>
    </div>
  );
}
