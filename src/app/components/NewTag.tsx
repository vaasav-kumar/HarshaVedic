import { cn } from "./ui/utils";

type NewTagProps = {
  variant?: "above" | "inline";
  className?: string;
};

export function NewTag({ variant = "above", className }: NewTagProps) {
  if (variant === "inline") {
    return (
      <span
        className={cn(
          "px-1.5 py-px rounded-sm bg-amber-500 text-white text-[9px] font-bold tracking-wide leading-tight",
          className,
        )}
      >
        NEW
      </span>
    );
  }

  return (
    <span
      className={cn(
        "pointer-events-none absolute left-1/2 -translate-x-1/2 -top-3.5 px-1.5 py-px rounded-sm bg-amber-500 text-white text-[9px] font-bold tracking-wide leading-tight shadow-sm",
        className,
      )}
    >
      NEW
    </span>
  );
}
