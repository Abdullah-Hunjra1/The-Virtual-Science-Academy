import { cn } from "@/lib/cn";

type LogoMarkProps = {
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Monogram used in the header and footer.
 * `dark` = navy tile (for white backgrounds), `light` = white tile (for navy backgrounds).
 */
export function LogoMark({ tone = "dark", className }: LogoMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-sm font-serif text-[0.95rem] font-semibold tracking-wider",
        tone === "dark" ? "bg-navy text-white" : "bg-white text-navy",
        className,
      )}
    >
      VSA
      <span className="absolute inset-x-1.5 bottom-1 h-px bg-accent" />
    </span>
  );
}