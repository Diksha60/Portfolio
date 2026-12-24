import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProfileDTO } from "@/types";
import { Container } from "@/components/ui/Container";
import { AvailabilityBadge } from "@/components/ui/Availability";
import { CopyEmail } from "./CopyEmail";

/** Inverted closing block: the one place the page flips its colours. */
export function ContactCTA({ profile }: { profile: ProfileDTO }) {
  return (
    <section aria-labelledby="cta-title" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1600px] bg-ink text-paper">
        <Container className="py-20 md:py-28">
          <p className="eyebrow text-paper/60!">
            <span className="text-accent-inv">§06</span> — Contact
          </p>
          <h2 id="cta-title" className="mt-8 max-w-[16ch] font-display text-display-lg font-normal">
            Got a system that needs building <em className="text-accent-inv">properly?</em>
          </h2>
          <div className="mt-14 grid gap-10 border-t border-paper/15 pt-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="max-w-[46ch] text-paper/70">
                Tell me what you&apos;re working on, what&apos;s in the way, and when it needs to ship. I usually reply
                within two working days.
              </p>
              <AvailabilityBadge status={profile.availability} className="mt-6 text-sm text-paper/80" />
            </div>
            <div className="flex flex-col gap-6 md:col-span-5 md:col-start-8">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-between border-b border-paper/30 pb-4 font-display text-3xl transition-colors hover:border-accent-inv hover:text-accent-inv"
              >
                Start a conversation
                <ArrowUpRight aria-hidden className="size-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              {profile.email ? <CopyEmail email={profile.email} className="font-mono text-sm text-paper/80" /> : null}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
