"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { login } from "@/actions/admin/auth";
import { initialActionState } from "@/lib/errors";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/Field";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initialActionState);
  return (
    <form action={action} className="space-y-5">
      {state.message ? (
        <p role="alert" className="border-l-2 border-accent bg-accent-soft/50 px-3 py-2 text-sm">
          {state.message}
        </p>
      ) : null}
      <TextField label="Username" name="username" autoCapitalize="none" spellCheck={false} autoComplete="username" required defaultValue={state.values?.username} />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" required />
      <input type="hidden" name="next" value={next} />
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
