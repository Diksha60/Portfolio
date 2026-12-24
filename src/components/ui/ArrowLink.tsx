import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Text link with an arrow that nudges on hover. External links open in a new tab. */
export function ArrowLink({
  href,
  children,
  className,
  external,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const Icon = isExternal ? ArrowUpRight : ArrowRight;
  const cls = cn(
    "group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent",
    className,
  );
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Icon
        aria-hidden
        className={cn(
          "size-4 transition-transform duration-300 ease-out-quart",
          isExternal ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : "group-hover:translate-x-1",
        )}
      />
    </>
  );
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
