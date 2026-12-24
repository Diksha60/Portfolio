import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { listPostsForAdmin } from "@/services/posts";
import { deletePost, togglePostStatus } from "@/actions/admin/posts";
import { cn, formatDate } from "@/lib/utils";
import { AdminPageHeader, Pagination, StatusPill } from "@/components/admin/PageHeader";
import { DeleteButton, ToggleButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Blog" };

export default async function AdminBlog({ searchParams }: PageProps<"/admin/blog">) {
  await requireAdminPage();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const page = Number(sp.page) || 1;
  const data = await listPostsForAdmin({ page, q, status });
  const qs = (extra: Record<string, string | number>) => {
    const p = new URLSearchParams({ ...(q && { q }), ...(status && { status }), ...Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, String(v)])) });
    return `/admin/blog?${p}`;
  };

  return (
    <>
      <AdminPageHeader
        title="Blog"
        description={`${data.total} ${status || "total"}`}
        actions={
          <Link href="/admin/blog/new" className={buttonClass("primary", "sm")}>
            <Plus aria-hidden className="size-4" /> New post
          </Link>
        }
      />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Filter by status" className="flex gap-1 text-sm">
          {[
            ["", "All"],
            ["published", "Published"],
            ["draft", "Drafts"],
          ].map(([v, label]) => (
            <Link
              key={v}
              href={v ? `/admin/blog?status=${v}` : "/admin/blog"}
              aria-current={status === v ? "page" : undefined}
              className={cn("rounded-sm px-3 py-1.5", status === v ? "bg-ink text-paper" : "text-muted hover:bg-surface hover:text-ink")}
            >
              {label}
            </Link>
          ))}
        </nav>
        <form role="search" className="sm:w-72">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <label htmlFor="q" className="sr-only">
            Search posts
          </label>
          <input id="q" name="q" defaultValue={q} placeholder="Search by title" className="h-9 w-full rounded-sm border border-rule bg-paper px-3 text-sm focus:border-ink focus:outline-none" />
        </form>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-rule-strong font-mono text-xs text-muted uppercase">
            <tr>
              <th className="py-3 pr-4 font-normal">Title</th>
              <th className="py-3 pr-4 font-normal">Category</th>
              <th className="py-3 pr-4 font-normal">Status</th>
              <th className="py-3 pr-4 font-normal">Published</th>
              <th className="py-3 font-normal">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((p) => (
              <tr key={p.id} className="border-b border-rule">
                <td className="py-3 pr-4">
                  <Link href={`/admin/blog/${p.id}`} className="font-medium text-ink hover:text-accent">
                    {p.title}
                  </Link>
                  <p className="flex items-center gap-2 font-mono text-xs text-muted">
                    /{p.slug} {p.featured ? <StatusPill tone="accent">Featured</StatusPill> : null}
                  </p>
                </td>
                <td className="py-3 pr-4 text-muted">{p.category?.name ?? "—"}</td>
                <td className="py-3 pr-4">
                  <ToggleButton action={togglePostStatus.bind(null, p.id)} on={p.status === "published"} onLabel="Published" offLabel="Draft" />
                </td>
                <td className="py-3 pr-4 font-mono text-xs text-muted">{p.publishedAt ? formatDate(p.publishedAt) : "—"}</td>
                <td className="py-3 text-right whitespace-nowrap">
                  {p.status === "published" ? (
                    <Link href={`/blog/${p.slug}`} target="_blank" className="mr-4 text-xs text-muted hover:text-ink">
                      View
                    </Link>
                  ) : null}
                  <DeleteButton action={deletePost.bind(null, p.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data.items.length ? <p className="py-10 text-sm text-muted">No posts found.</p> : null}
      </div>
      <Pagination page={data.page} totalPages={data.totalPages} hrefFor={(n) => qs({ page: n })} />
    </>
  );
}
