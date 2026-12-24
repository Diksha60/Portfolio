import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { listCategoriesForAdmin } from "@/services/categories";
import { deleteTaxonomy, saveTaxonomy } from "@/actions/admin/taxonomy";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { CategoryForm } from "@/components/admin/forms/TaxonomyForms";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Categories" };

export default async function AdminCategories({ searchParams }: PageProps<"/admin/categories">) {
  await requireAdminPage();
  const sp = await searchParams;
  const edit = typeof sp.edit === "string" ? sp.edit : null;
  const items = await listCategoriesForAdmin();
  const editing = edit ? await items.find((x) => x.id === edit) ?? null : null;

  return (
    <>
      <AdminPageHeader title="Categories" description="Blog categories. A category in use by posts cannot be deleted." />
      {sp.saved ? (
        <p role="status" className="mb-6 rounded-sm border border-rule bg-surface px-4 py-3 text-sm">
          Saved.
        </p>
      ) : null}
      <div className="grid gap-12 xl:grid-cols-[1fr_1.1fr]">
        <ul className="self-start border-t border-rule">
          {items.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-rule py-3 text-sm">
              <span className="min-w-0"><><span className="font-medium text-ink">{i.name}</span> <span className="ml-2 font-mono text-xs text-muted">/{i.slug}</span></></span>
              <span className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/categories?edit=${i.id}`} className="text-xs text-muted hover:text-ink">
                  Edit
                </Link>
                <DeleteButton action={deleteTaxonomy.bind(null, "categories", i.id)} />
              </span>
            </li>
          ))}
          {!items.length ? <li className="py-8 text-sm text-muted">Nothing here yet.</li> : null}
        </ul>
        <div>
          <CategoryForm key={editing?.id ?? "new"} item={editing} action={saveTaxonomy.bind(null, "categories", editing?.id ?? null)} />
        </div>
      </div>
    </>
  );
}
