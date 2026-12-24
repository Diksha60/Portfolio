import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { listSkillsForAdmin, getSkillForAdmin } from "@/services/about";
import { deleteTaxonomy, saveTaxonomy } from "@/actions/admin/taxonomy";
import { SKILL_GROUPS } from "@/constants/skills";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { SkillForm } from "@/components/admin/forms/TaxonomyForms";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Skills" };

export default async function AdminSkills({ searchParams }: PageProps<"/admin/skills">) {
  await requireAdminPage();
  const sp = await searchParams;
  const edit = typeof sp.edit === "string" ? sp.edit : null;
  const items = await listSkillsForAdmin();
  const editing = edit ? await getSkillForAdmin(edit) : null;

  return (
    <>
      <AdminPageHeader title="Skills" description="Grouped into the toolkit glossary on the home and About pages." />
      {sp.saved ? (
        <p role="status" className="mb-6 rounded-sm border border-rule bg-surface px-4 py-3 text-sm">
          Saved.
        </p>
      ) : null}
      <div className="grid gap-12 xl:grid-cols-[1fr_1.1fr]">
        <ul className="self-start border-t border-rule">
          {items.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-rule py-3 text-sm">
              <span className="min-w-0"><><span className="font-medium text-ink">{i.name}</span> <span className="ml-2 font-mono text-xs text-muted">{SKILL_GROUPS.find((g) => g.value === i.group)?.label} · {i.note || "—"}</span></></span>
              <span className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/skills?edit=${i.id}`} className="text-xs text-muted hover:text-ink">
                  Edit
                </Link>
                <DeleteButton action={deleteTaxonomy.bind(null, "skills", i.id)} />
              </span>
            </li>
          ))}
          {!items.length ? <li className="py-8 text-sm text-muted">Nothing here yet.</li> : null}
        </ul>
        <div>
          <SkillForm key={editing?.id ?? "new"} item={editing} action={saveTaxonomy.bind(null, "skills", editing?.id ?? null)} />
        </div>
      </div>
    </>
  );
}
