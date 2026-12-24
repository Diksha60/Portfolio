"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "X", href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "Email", href: `mailto:?subject=${enc(title)}&body=${enc(url)}` },
  ];
  return (
    <div>
      <p className="eyebrow mb-3">Share this</p>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="link-underline text-ink-soft hover:text-tone"
              aria-label={`Share on ${l.label}`}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {
                /* clipboard blocked */
              }
            }}
            className="inline-flex items-center gap-1.5 text-ink-soft hover:text-tone"
          >
            {copied ? <Check aria-hidden className="size-3.5" /> : <Link2 aria-hidden className="size-3.5" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
