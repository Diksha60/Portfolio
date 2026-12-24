"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import type { ActionState } from "@/lib/errors";
import { cn } from "@/lib/utils";

/** Two-step inline delete — no browser confirm() dialog. */
export function DeleteButton({
  action,
  label = "Delete",
  className,
}: {
  action: () => Promise<ActionState | void>;
  label?: string;
  className?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  if (!armed) {
    return (
      <button
        type="button"
        onClick={() => setArmed(true)}
        className={cn("inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent", className)}
      >
        <Trash2 aria-hidden className="size-3.5" /> {label}
      </button>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-2 text-xs", className)} role="group" aria-label="Confirm delete">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const res = await action();
            if (res && !res.ok) {
              setError(res.message ?? "Couldn't delete.");
              setArmed(false);
            }
          })
        }
        className="inline-flex items-center gap-1 rounded-sm bg-accent px-2 py-1 font-medium text-on-accent"
      >
        {pending ? <Loader2 aria-hidden className="size-3 animate-spin" /> : null}
        Confirm delete
      </button>
      <button type="button" onClick={() => setArmed(false)} className="text-muted hover:text-ink">
        Cancel
      </button>
      {error ? <span className="text-accent">{error}</span> : null}
    </span>
  );
}

/** Small pill that runs a server action (publish/feature/read toggles). */
export function ToggleButton({
  action,
  on,
  onLabel,
  offLabel,
}: {
  action: () => Promise<ActionState>;
  on: boolean;
  onLabel: string;
  offLabel: string;
}) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      aria-pressed={on}
      onClick={() => start(async () => void (await action()))}
      className={cn(
        "inline-flex min-w-20 items-center justify-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium transition-colors disabled:opacity-60",
        on ? "border-ink bg-ink text-paper" : "border-rule text-muted hover:border-ink hover:text-ink",
      )}
    >
      {pending ? <Loader2 aria-hidden className="size-3 animate-spin" /> : null}
      {on ? onLabel : offLabel}
    </button>
  );
}
