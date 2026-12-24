import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { listEducationForAdmin, getEducationForAdmin } from "@/services/about";
import { deleteTaxonomy, saveTaxonomy } from "@/actions/admin/taxonomy";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { EducationForm } from "@/components/admin/forms/TaxonomyForms";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Education" };

export default async function AdminEducation({ searchParams }: PageProps<"/admin/education">) {
  await requireAdminPage();
  const sp = await searchParams;
  const edit = typeof sp.edit === "string" ? sp.edit : null;
  const items = await listEducationForAdmin();
  const editing = edit ? await getEducationForAdmin(edit) : null;

  return (
    <>
      <AdminPageHeader title="Education" description="Shown on the About page." />
      {sp.saved ? (
        <p role="status" className="mb-6 rounded-sm border border-rule bg-surface px-4 py-3 text-sm">
          Saved.
        </p>
      ) : null}
      <div className="grid gap-12 xl:grid-cols-[1fr_1.1fr]">
        <ul className="self-start border-t border-rule">
          {items.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-rule py-3 text-sm">
              <span className="min-w-0"><><span className="font-medium text-ink">{i.qualification}</span> <span className="ml-2 text-xs text-muted">{i.institution} · {[i.startYear, i.endYear].filter(Boolean).join("–")}</span></></span>
              <span className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/education?edit=${i.id}`} className="text-xs text-muted hover:text-ink">
                  Edit
                </Link>
                <DeleteButton action={deleteTaxonomy.bind(null, "education", i.id)} />
              </span>
            </li>
          ))}
          {!items.length ? <li className="py-8 text-sm text-muted">Nothing here yet.</li> : null}
        </ul>
        <div>
          <EducationForm key={editing?.id ?? "new"} item={editing} action={saveTaxonomy.bind(null, "education", editing?.id ?? null)} />
        </div>
      </div>
    </>
  );
}
