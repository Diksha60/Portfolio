import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial section opener: a numbered margin note on the left rail,
 * the heading set in the wide column. Collapses to a stack on mobile.
 */
export function SectionHeader({
  index,
  label,
  title,
  aside,
  as: Heading = "h2",
  className,
  id,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  return (
    <header className={cn("grid gap-5 md:grid-cols-12 md:gap-8", className)}>
      <p className="eyebrow pt-2 md:col-span-3">
        {index ? <span className="text-accent">§{index}</span> : null}
        {index ? " — " : null}
        {label}
      </p>
      <div className="flex flex-col gap-6 md:col-span-9 lg:flex-row lg:items-end lg:justify-between">
        <Heading
          id={id}
          className={cn(
            "max-w-[18ch] font-display font-normal text-ink",
            Heading === "h1" ? "text-display-lg" : "text-display-md",
          )}
        >
          {title}
        </Heading>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </header>
  );
}
