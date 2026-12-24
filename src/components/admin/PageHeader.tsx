import Link from "next/link";
import type { ReactNode } from "react";

export function AdminPageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mb-10">
      {back ? (
        <Link href={back.href} className="font-mono text-xs text-muted hover:text-ink">
          ← {back.label}
        </Link>
      ) : null}
      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl text-ink">{title}</h1>
          {description ? <p className="mt-2 max-w-prose text-sm text-muted">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-3">{actions}</div> : null}
      </div>
    </header>
  );
}

export function Pagination({ page, totalPages, hrefFor }: { page: number; totalPages: number; hrefFor: (p: number) => string }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-between font-mono text-xs text-muted">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className="hover:text-ink">
          ← Previous
        </Link>
      ) : (
        <span />
      )}
      <span>
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className="hover:text-ink">
          Next →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

export function StatusPill({ tone, children }: { tone: "on" | "off" | "accent"; children: ReactNode }) {
  const cls =
    tone === "on" ? "bg-ink text-paper" : tone === "accent" ? "bg-accent text-on-accent" : "border border-rule text-muted";
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[0.7rem] font-medium ${cls}`}>{children}</span>;
}
