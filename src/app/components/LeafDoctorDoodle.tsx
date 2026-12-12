import { useEffect, useState } from "react";

export type DoodleCharacter =
  | "leaf-doctor"
  | "kapha"
  | "vata"
  | "vata-thinking"
  | "bottle";

const DOODLE_META: Record<
  DoodleCharacter,
  { width: number; height: number; alt: string; load: () => Promise<string> }
> = {
  "leaf-doctor": {
    width: 220,
    height: 196,
    alt: "Harsha Vedic leaf doctor doodle",
    load: () =>
      import("../../assets/leaf-doctor-doodle.gif").then((m) => m.default),
  },
  kapha: {
    width: 180,
    height: 157,
    alt: "Kapha earth buddy doodle",
    load: () =>
      import("../../assets/doodle-kapha-earth.gif").then((m) => m.default),
  },
  vata: {
    width: 180,
    height: 155,
    alt: "Vata wind spirit doodle",
    load: () =>
      import("../../assets/doodle-vata-wind.gif").then((m) => m.default),
  },
  "vata-thinking": {
    width: 180,
    height: 180,
    alt: "Vata wind spirit thinking doodle",
    load: () =>
      import("../../assets/doodle-vata-thinking.gif").then((m) => m.default),
  },
  bottle: {
    width: 180,
    height: 158,
    alt: "Herbal bottle doodle",
    load: () =>
      import("../../assets/doodle-herbal-bottle.gif").then((m) => m.default),
  },
};

type LeafDoctorDoodleProps = {
  character?: DoodleCharacter;
  className?: string;
  alt?: string;
  float?: boolean;
};

/**
 * Animated GIF doodles — each character is a separate dynamic import so
 * unused GIFs are not pulled into the first paint bundle.
 */
export function LeafDoctorDoodle({
  character = "leaf-doctor",
  className = "w-28",
  alt,
  float = false,
}: LeafDoctorDoodleProps) {
  const meta = DOODLE_META[character];
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    DOODLE_META[character].load().then((url) => {
      if (!cancelled) setSrc(url);
    });
    return () => {
      cancelled = true;
    };
  }, [character]);

  if (!src) {
    return (
      <span
        aria-hidden
        className={["inline-block", className].filter(Boolean).join(" ")}
        style={{ aspectRatio: `${meta.width} / ${meta.height}` }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt ?? meta.alt}
      width={meta.width}
      height={meta.height}
      decoding="async"
      loading="lazy"
      draggable={false}
      className={[
        "select-none pointer-events-none object-contain",
        float ? "animate-float" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
