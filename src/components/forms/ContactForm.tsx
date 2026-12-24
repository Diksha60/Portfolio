"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { submitContact } from "@/actions/contact";
import { initialActionState } from "@/lib/errors";
import { Button } from "@/components/ui/Button";
import { TextArea, TextField } from "./Field";

export function ContactForm() {
  // When the form became interactive — sent with each submission for the spam timing check.
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);
  const [state, action, pending] = useActionState(
    (prev: Parameters<typeof submitContact>[0], fd: FormData) => {
      fd.set("startedAt", String(mountedAt.current));
      return submitContact(prev, fd);
    },
    initialActionState,
  );
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.message) statusRef.current?.focus();
  }, [state]);

  if (state.ok) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-t border-ink pt-10 outline-none">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-on-accent">
          <Check aria-hidden className="size-5" />
        </span>
        <p className="mt-6 font-display text-display-sm text-ink">Message received.</p>
        <p className="mt-3 max-w-[44ch] text-muted">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};

  return (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      {state.message ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="border-l-2 border-accent bg-accent-soft/50 px-4 py-3 text-sm text-ink outline-none sm:col-span-2"
        >
          {state.message}
        </div>
      ) : null}
      <TextField label="Name" name="name" autoComplete="name" required maxLength={100} defaultValue={v.name} error={e.name} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={v.email}
        error={e.email}
      />
      <TextField
        label="Subject"
        name="subject"
        required
        maxLength={150}
        defaultValue={v.subject}
        error={e.subject}
        className="sm:col-span-2"
        placeholder="e.g. Rebuilding our booking flow"
      />
      <TextArea
        label="Message"
        name="message"
        required
        rows={7}
        maxLength={5000}
        defaultValue={v.message}
        error={e.message}
        className="sm:col-span-2"
        hint="What you're building, where it's stuck, and any timeline."
      />
      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">Your details are only used to reply to you.</p>
        <Button type="submit" size="lg" disabled={pending} className="group">
          {pending ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
