import leafDoctorGif from "../../assets/leaf-doctor-doodle.gif";
import kaphaEarthGif from "../../assets/doodle-kapha-earth.gif";
import vataWindGif from "../../assets/doodle-vata-wind.gif";
import vataThinkingGif from "../../assets/doodle-vata-thinking.gif";
import herbalBottleGif from "../../assets/doodle-herbal-bottle.gif";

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
    src: leafDoctorGif,
    width: 320,
    height: 284,
    alt: "Harsha Vedic leaf doctor doodle",
  },
  kapha: {
    src: kaphaEarthGif,
    width: 300,
    height: 262,
    alt: "Kapha earth buddy doodle",
  },
  vata: {
    src: vataWindGif,
    width: 300,
    height: 259,
    alt: "Vata wind spirit doodle",
  },
  "vata-thinking": {
    src: vataThinkingGif,
    width: 300,
    height: 300,
    alt: "Vata wind spirit thinking doodle",
  },
  bottle: {
    src: herbalBottleGif,
    width: 300,
    height: 264,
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
 * Animated doodle mascots for light decorative accents.
 * All assets are GIFs with transparent backgrounds.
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
