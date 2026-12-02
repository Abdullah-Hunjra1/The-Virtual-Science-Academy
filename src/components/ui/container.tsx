import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const widths = {
  default: "max-w-6xl",
  narrow: "max-w-3xl",
} as const;

type ContainerProps = {
  as?: ElementType;
  size?: keyof typeof widths;
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widths[size], className)}>
      {children}
    </Tag>
  );
}
