"use client";

import { createContext, useActionState, useContext, useEffect, useRef, type ReactNode } from "react";
import { Check, Loader2 } from "lucide-react";
import { initialActionState, type ActionState } from "@/lib/errors";
import { Button } from "@/components/ui/Button";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

const FormStateContext = createContext<ActionState>(initialActionState);

/** Field-level access to the last action result (errors + echoed values). */
export function useFormResult() {
  return useContext(FormStateContext);
}

/**
 * Wraps a server action form with consistent feedback: a status banner,
 * field errors via context, and a sticky save bar.
 */
export function AdminForm({
  action,
  children,
  submitLabel = "Save",
  notice,
}: {
  action: Action;
  children: ReactNode;
  submitLabel?: string;
  notice?: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialActionState);
  const bannerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.message) bannerRef.current?.focus();
  }, [state]);

  const message = state.message ?? notice;
  return (
    <FormStateContext value={state}>
      <form action={formAction} noValidate className="space-y-10">
        {message ? (
          <div
            ref={bannerRef}
            tabIndex={-1}
            role={state.ok || !state.message ? "status" : "alert"}
            className={
              "flex items-center gap-3 rounded-sm border px-4 py-3 text-sm outline-none " +
              (state.ok || !state.message ? "border-rule bg-surface text-ink" : "border-accent/50 bg-accent-soft/50 text-ink")
            }
          >
            {state.ok || !state.message ? <Check aria-hidden className="size-4 text-accent" /> : null}
            {message}
          </div>
        ) : null}
        {children}
        <div className="sticky bottom-0 z-10 -mx-5 flex items-center justify-end gap-3 border-t border-rule bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
          <Button type="submit" disabled={pending}>
            {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
            {pending ? "Saving…" : submitLabel}
          </Button>
        </div>
      </form>
    </FormStateContext>
  );
}

export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <fieldset className="grid gap-6 border-t border-rule pt-8 lg:grid-cols-12">
      <legend className="sr-only">{title}</legend>
      <div className="lg:col-span-4">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {description ? <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p> : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">{children}</div>
    </fieldset>
  );
}
