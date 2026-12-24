"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={
        "group relative grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-surface " +
        (className ?? "")
      }
    >
      <Sun aria-hidden className="size-[1.05rem] rotate-0 transition-transform duration-500 group-hover:rotate-45 dark:hidden" />
      <Moon aria-hidden className="hidden size-[1.05rem] transition-transform duration-500 group-hover:-rotate-12 dark:block" />
    </button>
  );
}
