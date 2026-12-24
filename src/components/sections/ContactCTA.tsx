import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ProfileDTO } from "@/types";
import { Container } from "@/components/ui/Container";
import { AvailabilityBadge } from "@/components/ui/Availability";
import { CopyEmail } from "./CopyEmail";

/** Closing invitation, set on the site's strongest colour. */
export function ContactCTA({ profile }: { profile: ProfileDTO }) {
  return (
    <section aria-labelledby="cta-title" className="px-3 sm:px-5">
      <div className="on-accent mx-auto max-w-[1600px] rounded-[2rem] bg-accent-panel text-on-accent-panel md:rounded-[3rem]">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
          <div className="md:col-span-7">
            <h2 id="cta-title" className="max-w-[14ch] font-display text-display-lg font-normal">
              Have something in mind? <em>Let&apos;s talk.</em>
            </h2>
            <AvailabilityBadge status={profile.availability} inherit className="mt-8 text-base" />
          </div>
          <div className="flex flex-col items-start gap-7 self-end md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="max-w-[46ch] text-lg leading-relaxed">
              Tell me what you&apos;re working on, what&apos;s in the way, and when it needs to ship. I usually reply
              within two working days.
            </p>
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center gap-2 rounded-full bg-paper px-7 text-lg font-medium text-ink transition-transform duration-200 active:scale-[0.98]"
            >
              Say hello
              <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {profile.email ? <CopyEmail email={profile.email} className="text-base" /> : null}
          </div>
        </Container>
      </div>
    </section>
  );
}
