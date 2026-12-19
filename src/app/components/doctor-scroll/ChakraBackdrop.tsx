import { motion, useScroll, useTransform } from "motion/react";
import emblem from "../../../assets/harsha-vedic-emblem-mask.png";

/**
 * Fixed backdrop for the warm theme: a yellow-to-ochre gradient with brown
 * edges, and the Harsha Vedic emblem drawn in a single brown. The emblem is
 * used as a CSS mask, so only its shape shows, in one colour. It turns as you
 * scroll. It stays behind the page so the copy and cards move over it.
 */
export function ChakraBackdrop({ reduce }: { reduce: boolean }) {
  const { scrollYProgress } = useScroll();
  const spin = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(165deg,#ecfdf5_0%,#e6eecb_26%,#e8d5a3_58%,#c6a35a_100%)]"
    >
      {/* Brown vignette at the edges keeps the warm gradient grounded */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_42%,rgba(92,52,20,0.42)_100%)]" />
      <div className="absolute -top-[20vmax] -left-[12vmax] h-[60vmax] w-[60vmax] rounded-full bg-[#fff3c4]/70 blur-[110px]" />
      {/* Light mint wash in the lower-left keeps the hero copy area bright, not dark */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_95%,rgba(236,253,245,0.55)_0%,transparent_55%)]" />

      <motion.div
        className="absolute top-1/2 left-1/2 h-[84vmin] w-[84vmin] -translate-x-[34%] -translate-y-1/2 bg-[#6b3f17] opacity-[0.3] md:-translate-x-[40%]"
        style={{
          maskImage: `url(${emblem})`,
          WebkitMaskImage: `url(${emblem})`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
          ...(reduce ? {} : { rotate: spin, y: drift }),
        }}
      />
    </div>
  );
}
