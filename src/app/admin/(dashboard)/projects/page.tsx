import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { listProjectsForAdmin } from "@/services/projects";
import { deleteProject, toggleProjectFlag } from "@/actions/admin/projects";
import { formatDate } from "@/lib/utils";
import { AdminPageHeader, Pagination } from "@/components/admin/PageHeader";
import { DeleteButton, ToggleButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Projects" };

export default async function AdminProjects({ searchParams }: PageProps<"/admin/projects">) {
  await requireAdminPage();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) : "";
  const page = Number(sp.page) || 1;
  const data = await listProjectsForAdmin({ page, q });

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description={`${data.total} total`}
        actions={
          <Link href="/admin/projects/new" className={buttonClass("primary", "sm")}>
            <Plus aria-hidden className="size-4" /> New project
          </Link>
        }
      />
      <form className="relative mb-6 max-w-sm" role="search">
        <label htmlFor="q" className="sr-only">
          Search projects
        </label>
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input id="q" name="q" defaultValue={q} placeholder="Search by title" className="h-9 w-full rounded-sm border border-rule bg-paper pr-3 pl-9 text-sm focus:border-ink focus:outline-none" />
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-rule-strong font-mono text-xs text-muted uppercase">
            <tr>
              <th className="py-3 pr-4 font-normal">Title</th>
              <th className="py-3 pr-4 font-normal">Category</th>
              <th className="py-3 pr-4 font-normal">Status</th>
              <th className="py-3 pr-4 font-normal">Featured</th>
              <th className="py-3 pr-4 font-normal">Updated</th>
              <th className="py-3 font-normal">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((p) => (
              <tr key={p.id} className="border-b border-rule align-middle">
                <td className="py-3 pr-4">
                  <Link href={`/admin/projects/${p.id}`} className="font-medium text-ink hover:text-accent">
                    {p.title}
                  </Link>
                  <p className="font-mono text-xs text-muted">/{p.slug}</p>
                </td>
                <td className="py-3 pr-4 text-muted">{p.category || "—"}</td>
                <td className="py-3 pr-4">
                  <ToggleButton action={toggleProjectFlag.bind(null, p.id, "published")} on={p.published} onLabel="Published" offLabel="Draft" />
                </td>
                <td className="py-3 pr-4">
                  <ToggleButton action={toggleProjectFlag.bind(null, p.id, "featured")} on={p.featured} onLabel="Featured" offLabel="—" />
                </td>
                <td className="py-3 pr-4 font-mono text-xs text-muted">{formatDate(p.updatedAt)}</td>
                <td className="py-3 text-right whitespace-nowrap">
                  {p.published ? (
                    <Link href={`/projects/${p.slug}`} target="_blank" className="mr-4 text-xs text-muted hover:text-ink">
                      View
                    </Link>
                  ) : null}
                  <DeleteButton action={deleteProject.bind(null, p.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data.items.length ? <p className="py-10 text-sm text-muted">{q ? "No projects match." : "No projects yet."}</p> : null}
      </div>
      <Pagination page={data.page} totalPages={data.totalPages} hrefFor={(n) => `/admin/projects?page=${n}${q ? `&q=${encodeURIComponent(q)}` : ""}`} />
    </>
  );
}
