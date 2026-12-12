import { cn } from "./ui/utils";

type NewTagProps = {
  variant?: "above" | "inline";
  className?: string;
};

/** High-contrast NEW pill (dark text on amber) for WCAG. */
export function NewTag({ variant = "above", className }: NewTagProps) {
  const base =
    "rounded-sm bg-amber-300 px-1.5 py-px text-[9px] font-bold leading-tight tracking-wide text-amber-950";

  if (variant === "inline") {
    return <span className={cn(base, className)}>NEW</span>;
  }

  return (
    <span
      className={cn(
        "pointer-events-none absolute left-1/2 top-[-0.875rem] -translate-x-1/2 shadow-sm",
        base,
        className,
      )}
    >
      NEW
    </span>
  );
}
