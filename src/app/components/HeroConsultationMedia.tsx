import chatSrc from "../../assets/instagram-consultation-chat.webp";

type HeroConsultationMediaProps = {
  alt: string;
  className?: string;
};

/** Instagram consultation chat screenshot for the hero iPhone frame. */
export function HeroConsultationMedia({
  alt,
  className = "block h-auto w-full",
}: HeroConsultationMediaProps) {
  return (
    <img
      src={chatSrc}
      alt={alt}
      className={className}
      width={578}
      height={1024}
      decoding="async"
      fetchPriority="low"
    />
  );
}
