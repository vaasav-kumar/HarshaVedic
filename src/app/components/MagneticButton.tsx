import {
  useRef,
  type MouseEvent,
  type ReactNode,
  type CSSProperties,
} from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  strength?: number;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

/** Subtle pointer magnetism — luxury micro-interaction on CTAs. */
export function MagneticButton({
  children,
  className = "",
  style,
  strength = 0.28,
  disabled,
  type = "button",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || disabled) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY, ...style }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}
