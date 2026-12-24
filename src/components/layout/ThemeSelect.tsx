"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useId, useSyncExternalStore } from "react";
import { setTheme, subscribeTheme, themePreference, type ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

const getServerSnapshot = (): ThemePreference | null => null;

/** Full theme choice, including following the device. The header has the quick toggle. */
export function ThemeSelect({ className }: { className?: string }) {
  const name = useId();
  const preference = useSyncExternalStore<ThemePreference | null>(
    subscribeTheme,
    themePreference,
    getServerSnapshot,
  );

  return (
    <fieldset className={cn("inline-flex rounded-full bg-surface p-1", className)}>
      <legend className="sr-only">Colour theme</legend>
      {OPTIONS.map(({ value, label, Icon }) => (
        <label
          key={value}
          className="relative flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3.5 text-sm font-medium text-muted transition-colors hover:text-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
        >
          <input
            type="radio"
            name={name}
            value={value}
            checked={preference === value}
            onChange={() => setTheme(value)}
            className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
          />
          <Icon aria-hidden className="size-4" />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
