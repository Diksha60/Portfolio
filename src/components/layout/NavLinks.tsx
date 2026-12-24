"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { NAV_LINKS } from "@/lib/site";
import { pageTone } from "@/constants/tones";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop nav with a shared-layout pill that slides to the active item. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {NAV_LINKS.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <li key={link.href} data-tone={pageTone(link.href)} className="relative">
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative block rounded-full px-4 py-2 text-[0.95rem] transition-colors",
                active ? "font-medium text-tone" : "text-ink-soft hover:bg-tone-tint hover:text-tone",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-full bg-tone-tint"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
              <span className="relative">{link.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Static fallback used while the pathname is unknown during prerender. */
export function NavLinksStatic() {
  return (
    <ul className="flex items-center gap-1">
      {NAV_LINKS.map((link) => (
        <li key={link.href} data-tone={pageTone(link.href)}>
          <Link href={link.href} className="block rounded-full px-4 py-2 text-[0.95rem] text-ink-soft hover:bg-tone-tint hover:text-tone">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
