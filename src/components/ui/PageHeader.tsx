import type { ReactNode } from "react";
import type { Tone } from "@/constants/tones";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

/** Full-width coloured band that opens every inner page in that page's own tone. */
export function PageHeader({
  tone,
  crumbs,
  title,
  intro,
  aside,
  className,
}: {
  tone: Tone;
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <header data-tone={tone} className={cn("on-tone rounded-b-[2rem] md:rounded-b-[3rem]", className)}>
      <Container className="pt-8 pb-12 md:pt-10 md:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <div className={aside ? "md:col-span-8" : "md:col-span-10"}>
            <h1 className="font-display text-display-lg font-normal break-words text-ink">{title}</h1>
            {intro ? <div className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft md:text-xl">{intro}</div> : null}
          </div>
          {aside ? <div className="self-end md:col-span-4 lg:col-span-3 lg:col-start-10">{aside}</div> : null}
        </div>
      </Container>
    </header>
  );
}
