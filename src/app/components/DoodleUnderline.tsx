import type { ReactNode } from "react";
import { cn } from "./ui/utils";

type DoodleUnderlineProps = {
  children: ReactNode;
  className?: string;
};

/** Hand-drawn marker underline for emphasis (doodle style). */
export function DoodleUnderline({ children, className }: DoodleUnderlineProps) {
  return (
    <span
      className={cn(
        "relative inline font-semibold text-brand-ink [box-decoration-break:clone]",
        className,
      )}
    >
      <span className="relative z-[1]">{children}</span>
      <svg
        className="pointer-events-none absolute -bottom-[0.15em] left-0 h-[0.45em] w-full text-accent-strong"
        viewBox="0 0 120 10"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M1.5 6.8 C18 2.2, 32 8.8, 48 5.2 C62 2.2, 74 8.5, 88 4.8 C100 2.2, 110 7.2, 118.5 5.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        <path
          d="M3 8.2 C22 5.5, 40 9.2, 58 6.8 C76 4.5, 94 9, 117 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>
    </span>
  );
}
