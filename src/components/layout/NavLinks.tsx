"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop nav with a shared-layout underline that slides to the active item. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {NAV_LINKS.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <li key={link.href} className="relative">
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative block px-3 py-2 text-sm transition-colors",
                active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {link.label}
              {active ? (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-x-3 -bottom-px h-px bg-accent"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              ) : null}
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
        <li key={link.href}>
          <Link href={link.href} className="block px-3 py-2 text-sm text-muted hover:text-ink">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
