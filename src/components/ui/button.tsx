import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "bg-navy text-white hover:bg-navy/90",
  outline:
    "border border-primary bg-white text-primary hover:bg-surface",
  ghost: "bg-transparent text-navy hover:bg-surface",
  // For dark (navy) backgrounds
  accent: "bg-accent text-navy hover:brightness-95",
  light:
    "border border-white/30 bg-transparent text-white hover:bg-white/10",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-12 px-6 text-base",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type ButtonBase = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = ButtonBase &
  (
    | (Omit<ComponentProps<"button">, "className" | "children"> & {
        href?: undefined;
      })
    | (Omit<ComponentProps<typeof Link>, "className" | "children" | "href"> & {
        href: string;
      })
  );

function buttonClasses(variant: Variant, size: Size, className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = buttonClasses(variant, size, className);

  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props;
    const external = /^(https?:|mailto:|tel:)/.test(href);

    if (external) {
      return (
        <a href={href} className={classes} {...linkProps}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}