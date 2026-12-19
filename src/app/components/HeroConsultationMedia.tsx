/** Animated Instagram-style doctor-patient chat (Priya and Dr. Harsita), embedded for the hero iPhone frame. */
export function HeroConsultationMedia({
  alt,
  className = "block w-full",
}: {
  alt: string;
  className?: string;
}) {
  return (
    <iframe
      src="/social-chat-instagram-iphone-priya.html?embed"
      title={alt}
      className={className}
      loading="lazy"
      style={{ aspectRatio: "420 / 745", border: 0, height: "auto" }}
    />
  );
}
