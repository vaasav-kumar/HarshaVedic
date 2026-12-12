import type { ReactNode, CSSProperties } from "react";
import { MagneticButton } from "./MagneticButton";
import { ds } from "../designSystem";
import { cn } from "./ui/utils";

type PrimaryButtonProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  strength?: number;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  /** When set, renders as an anchor with the same hover treatment (no magnetism). */
  href?: string;
  target?: string;
  rel?: string;
};

/**
 * Site-wide primary CTA — same gold fill, hover brighten, and shine sweep
 * as Hero "Reserve a consultation".
 */
export function PrimaryButton({
  children,
  className,
  style,
  strength,
  disabled,
  type = "button",
  onClick,
  href,
  target,
  rel,
}: PrimaryButtonProps) {
  const classes = cn(ds.btnPrimary, className);
  const content = (
    <>
      <span className={ds.btnShine} aria-hidden />
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classes}
        style={style}
      >
        {content}
      </a>
    );
  }

  return (
    <MagneticButton
      type={type}
      disabled={disabled}
      onClick={onClick}
      strength={strength}
      className={classes}
      style={style}
    >
      {content}
    </MagneticButton>
  );
}
