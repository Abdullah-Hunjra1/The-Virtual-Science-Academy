import Image from "next/image";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** `dark` = navy logo for white backgrounds, `light` = white logo for the navy footer. */
  tone?: "dark" | "light";
  /** Load straight away instead of lazily (use for the header, which is always on screen). */
  eager?: boolean;
  /** Set the width here (for example `w-72`). The height follows automatically. */
  className?: string;
};

export function Logo({ tone = "dark", eager = false, className }: LogoProps) {
  return (
    <Image
      src={
        tone === "dark"
          ? "/images/logo-wide.png"
          : "/images/logo-wide-light.png"
      }
      alt={siteConfig.name}
      width={1209}
      height={143}
      loading={eager ? "eager" : "lazy"}
      className={cn("h-auto", className)}
    />
  );
}