import leafDoctorPng from "../../assets/leaf-doctor-doodle.png";
import kaphaEarthWebp from "../../assets/doodle-kapha-earth.webp";
import vataWindWebp from "../../assets/doodle-vata-wind.webp";
import vataThinkingWebp from "../../assets/doodle-vata-thinking.webp";
import herbalBottleWebp from "../../assets/doodle-herbal-bottle.webp";

export type DoodleCharacter =
  | "leaf-doctor"
  | "kapha"
  | "vata"
  | "vata-thinking"
  | "bottle";

const DOODLES: Record<
  DoodleCharacter,
  { src: string; width: number; height: number; alt: string }
> = {
  "leaf-doctor": {
    src: leafDoctorPng,
    width: 256,
    height: 228,
    alt: "Harsha Vedic leaf doctor doodle",
  },
  kapha: {
    src: kaphaEarthWebp,
    width: 220,
    height: 192,
    alt: "Kapha earth buddy doodle",
  },
  vata: {
    src: vataWindWebp,
    width: 220,
    height: 190,
    alt: "Vata wind spirit doodle",
  },
  "vata-thinking": {
    src: vataThinkingWebp,
    width: 220,
    height: 220,
    alt: "Vata wind spirit thinking doodle",
  },
  bottle: {
    src: herbalBottleWebp,
    width: 220,
    height: 194,
    alt: "Herbal bottle doodle",
  },
};

type LeafDoctorDoodleProps = {
  character?: DoodleCharacter;
  className?: string;
  alt?: string;
  float?: boolean;
};

/**
 * Decorative doodle mascots. Leaf doctor uses a static PNG; others use
 * compressed animated WebP. All load lazily off the critical path.
 */
export function LeafDoctorDoodle({
  character = "leaf-doctor",
  className = "w-28",
  alt,
  float = false,
}: LeafDoctorDoodleProps) {
  const doodle = DOODLES[character];

  return (
    <img
      src={doodle.src}
      alt={alt ?? doodle.alt}
      width={doodle.width}
      height={doodle.height}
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
