import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "./ui/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees from center (default 14). */
  maxTilt?: number;
  /** Scale while hovering (default 1.06). */
  scale?: number;
  /** Soft glow color used in the elevated shadow. */
  glowColor?: string;
};

const IDLE_TRANSFORM =
  "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

const DESKTOP_HOVER_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 1024px)";

/**
 * Growth.design-style hover: mouse-tracked 3D tilt, slight scale-up,
 * and a soft elevated glow. Active on desktop pointers only.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 14,
  scale = 1.06,
  glowColor = "rgba(22, 163, 74, 0.35)",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [transform, setTransform] = useState(IDLE_TRANSFORM);
  const [hovered, setHovered] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const desktopHover = window.matchMedia(DESKTOP_HOVER_QUERY);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setEnabled(desktopHover.matches && !reducedMotion.matches);
    };

    sync();
    desktopHover.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      desktopHover.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!enabled && hovered) {
      setHovered(false);
      setTransform(IDLE_TRANSFORM);
    }
  }, [enabled, hovered]);

  const handleMouseMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!enabled) return;

      const el = ref.current;
      if (!el) return;

      const { clientX, clientY } = event;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        setTransform(
          `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
        );
      });
    },
    [enabled, maxTilt, scale],
  );

  const handleMouseEnter = () => {
    if (enabled) setHovered(true);
  };

  const handleMouseLeave = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    setHovered(false);
    setTransform(IDLE_TRANSFORM);
  };

  const style: CSSProperties | undefined = enabled
    ? {
        transform,
        transition: hovered
          ? "transform 80ms ease-out, box-shadow 200ms ease-out"
          : "transform 400ms ease-out, box-shadow 400ms ease-out",
        boxShadow: hovered
          ? `0 25px 50px -12px ${glowColor}, 0 12px 24px -8px rgba(0, 0, 0, 0.25)`
          : undefined,
      }
    : undefined;

  return (
    <div
      ref={ref}
      onMouseMove={enabled ? handleMouseMove : undefined}
      onMouseEnter={enabled ? handleMouseEnter : undefined}
      onMouseLeave={enabled ? handleMouseLeave : undefined}
      className={cn(
        "relative",
        enabled && "will-change-transform",
        enabled && hovered && "z-20",
        className,
      )}
      style={style}
    >
      {/* Inner clip keeps rounded corners intact during 3D transforms
          without clipping the outer glow shadow. */}
      <div className="h-full overflow-hidden rounded-[inherit]">{children}</div>
    </div>
  );
}
