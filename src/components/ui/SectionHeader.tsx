import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section opener: a heading, an optional plain-spoken line under it, and a link on the right. */
export function SectionHeader({
  title,
  intro,
  aside,
  className,
  id,
}: {
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8", className)}>
      <div>
        <h2 id={id} className="font-display text-display-md font-normal text-ink">
          {title}
        </h2>
        {intro ? <p className="mt-3 max-w-[52ch] text-lg text-muted">{intro}</p> : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </header>
  );
}
