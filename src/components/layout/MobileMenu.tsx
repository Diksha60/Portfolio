"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/site";
import { pageTone } from "@/constants/tones";
import { cn } from "@/lib/utils";
import { ThemeSelect } from "./ThemeSelect";

export function MobileMenu({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close when the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 flex h-11 items-center gap-2.5 rounded-full px-3 text-base font-medium text-ink"
      >
        <span>{open ? "Close" : "Menu"}</span>
        <span aria-hidden className="relative block h-2.5 w-5">
          <span
            className={cn(
              "absolute left-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300",
              open ? "top-1/2 rotate-45" : "top-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 h-0.5 w-full rounded-full bg-current transition-transform duration-300",
              open ? "top-1/2 -rotate-45" : "bottom-0",
            )}
          />
        </span>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-5 pt-24 pb-10"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                    data-tone={pageTone(link.href)}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="on-tone block rounded-2xl px-5 py-4 font-display text-3xl text-tone"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col items-start gap-5 pt-8">
              <ThemeSelect />
              {email ? (
                <a href={`mailto:${email}`} className="text-base text-ink-soft">
                  {email}
                </a>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
