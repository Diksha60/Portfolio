import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle fade-and-rise as a block scrolls into view, driven purely by CSS
 * scroll timelines. Content is always visible by default: browsers without
 * `animation-timeline` support (or with reduced motion) simply show it.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  return (
    <Tag className={cn("reveal", className)} style={{ "--reveal-delay": `${delay * 100}px` } as CSSProperties}>
      {children}
    </Tag>
  );
}
