import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { listMessages } from "@/services/messages";
import { deleteMessage, setMessageRead } from "@/actions/admin/messages";
import { cn, formatDate } from "@/lib/utils";
import { AdminPageHeader, Pagination } from "@/components/admin/PageHeader";
import { DeleteButton, ToggleButton } from "@/components/admin/ActionButtons";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Messages" };

export default async function AdminMessages({ searchParams }: PageProps<"/admin/messages">) {
  await requireAdminPage();
  const sp = await searchParams;
  const filter = typeof sp.filter === "string" ? sp.filter : "";
  const page = Number(sp.page) || 1;
  const data = await listMessages({ page, filter });
  return (
    <>
      <AdminPageHeader title="Messages" description="Submissions from the contact form." />
      <nav aria-label="Filter messages" className="mb-6 flex gap-1 text-sm">
        {[
          ["", "All"],
          ["unread", "Unread"],
          ["read", "Read"],
        ].map(([v, label]) => (
          <Link
            key={v}
            href={v ? `/admin/messages?filter=${v}` : "/admin/messages"}
            aria-current={filter === v ? "page" : undefined}
            className={cn("rounded-sm px-3 py-1.5", filter === v ? "bg-ink text-paper" : "text-muted hover:bg-surface hover:text-ink")}
          >
            {label}
          </Link>
        ))}
      </nav>
      <ul className="border-t border-rule">
        {data.items.map((m) => (
          <li key={m.id} className="grid gap-3 border-b border-rule py-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <Link href={`/admin/messages/${m.id}`} className="group flex min-w-0 items-start gap-3">
              <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", m.read ? "bg-transparent" : "bg-accent")} />
              <span className="min-w-0">
                <span className={cn("block truncate text-sm group-hover:text-accent", m.read ? "text-ink-soft" : "font-semibold text-ink")}>
                  {m.subject}
                </span>
                <span className="block truncate text-xs text-muted">
                  {m.name} &lt;{m.email}&gt; · {formatDate(m.createdAt)}
                </span>
              </span>
            </Link>
            <span className="flex items-center gap-4 pl-5 sm:pl-0">
              <ToggleButton action={setMessageRead.bind(null, m.id, !m.read)} on={m.read} onLabel="Read" offLabel="Unread" />
              <DeleteButton action={deleteMessage.bind(null, m.id)} />
            </span>
          </li>
        ))}
      </ul>
      {!data.items.length ? <p className="py-10 text-sm text-muted">No messages.</p> : null}
      <Pagination page={data.page} totalPages={data.totalPages} hrefFor={(n) => `/admin/messages?page=${n}${filter ? `&filter=${filter}` : ""}`} />
    </>
  );
}
