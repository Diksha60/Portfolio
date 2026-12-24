import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { getDashboardStats } from "@/services/dashboard";
import { formatDate } from "@/lib/utils";
import { AdminPageHeader, StatusPill } from "@/components/admin/PageHeader";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Dashboard" };

export default async function AdminDashboard() {
  await requireAdminPage();
  const s = await getDashboardStats();
  const stats = [
    { label: "Projects", value: s.projects, sub: `${s.publishedProjects} published`, href: "/admin/projects" },
    { label: "Blog posts", value: s.posts, sub: `${s.drafts} drafts`, href: "/admin/blog" },
    { label: "Messages", value: s.messages, sub: `${s.unread} unread`, href: "/admin/messages" },
    { label: "Experience", value: s.experience, sub: "entries", href: "/admin/experience" },
  ];
  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Everything on the public site is managed from here."
        actions={
          <Link href="/" target="_blank" className={buttonClass("outline", "sm")}>
            View site
          </Link>
        }
      />
      <dl className="grid grid-cols-2 border-t border-l border-rule lg:grid-cols-4">
        {stats.map((st) => (
          <Link key={st.label} href={st.href} className="group border-r border-b border-rule p-5 transition-colors hover:bg-surface">
            <dt className="eyebrow">{st.label}</dt>
            <dd className="mt-3 font-display text-5xl text-ink">{st.value}</dd>
            <dd className="mt-1 text-xs text-muted">{st.sub}</dd>
          </Link>
        ))}
      </dl>

      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        <section aria-labelledby="recent" className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent" className="text-sm font-semibold">
              Recent messages
            </h2>
            <Link href="/admin/messages" className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
              All messages <ArrowRight aria-hidden className="size-3" />
            </Link>
          </div>
          {s.recentMessages.length ? (
            <ul className="border-t border-rule">
              {s.recentMessages.map((m) => (
                <li key={m.id}>
                  <Link href={`/admin/messages/${m.id}`} className="flex items-start gap-4 border-b border-rule py-4 hover:bg-surface/60">
                    <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${m.read ? "bg-transparent" : "bg-accent"}`} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className={`truncate text-sm ${m.read ? "text-ink-soft" : "font-semibold text-ink"}`}>{m.subject}</span>
                        <span className="shrink-0 font-mono text-xs text-muted">{formatDate(m.createdAt)}</span>
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {m.name} — {m.message}
                      </span>
                    </span>
                    {!m.read ? <StatusPill tone="accent">New</StatusPill> : null}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-t border-rule py-8 text-sm text-muted">No messages yet.</p>
          )}
        </section>
        <section aria-labelledby="quick">
          <h2 id="quick" className="mb-4 text-sm font-semibold">
            Quick actions
          </h2>
          <ul className="space-y-2">
            {[
              ["/admin/projects/new", "New project"],
              ["/admin/blog/new", "New blog post"],
              ["/admin/experience/new", "Add experience"],
              ["/admin/profile", "Edit profile"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="flex items-center justify-between rounded-sm border border-rule px-4 py-3 text-sm hover:border-ink">
                  {label}
                  <Plus aria-hidden className="size-4 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
