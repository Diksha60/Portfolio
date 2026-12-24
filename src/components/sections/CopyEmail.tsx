"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className={"group inline-flex items-center gap-3 text-left " + (className ?? "")}
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      <span className="link-underline">{email}</span>
      <span className="grid size-8 place-items-center rounded-full border border-current/30 transition-colors group-hover:border-current">
        {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
      </span>
      <span role="status" aria-live="polite" className="font-mono text-xs opacity-70">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
