"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { isDarkTheme, setTheme, subscribeTheme } from "@/lib/theme";

const getServerSnapshot = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const isDark = useSyncExternalStore(subscribeTheme, isDarkTheme, getServerSnapshot);

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={
        "group relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface " +
        (className ?? "")
      }
    >
      <Sun aria-hidden className="size-[1.05rem] rotate-0 transition-transform duration-500 group-hover:rotate-45 dark:hidden" />
      <Moon aria-hidden className="hidden size-[1.05rem] transition-transform duration-500 group-hover:-rotate-12 dark:block" />
    </button>
  );
}
