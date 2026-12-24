import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { listExperienceForAdmin } from "@/services/experience";
import { deleteExperience } from "@/actions/admin/experience";
import { formatPeriod } from "@/lib/utils";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Experience" };

export default async function AdminExperience({ searchParams }: PageProps<"/admin/experience">) {
  await requireAdminPage();
  const [items, sp] = await Promise.all([listExperienceForAdmin(), searchParams]);
  return (
    <>
      <AdminPageHeader
        title="Experience"
        description="Displayed chronologically on the Experience page, About page and home page."
        actions={
          <Link href="/admin/experience/new" className={buttonClass("primary", "sm")}>
            <Plus aria-hidden className="size-4" /> Add experience
          </Link>
        }
      />
      {sp.saved ? (
        <p role="status" className="mb-6 rounded-sm border border-rule bg-surface px-4 py-3 text-sm">
          Saved.
        </p>
      ) : null}
      <ul className="border-t border-rule">
        {items.map((e) => (
          <li key={e.id} className="flex flex-col gap-2 border-b border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Link href={`/admin/experience/${e.id}`} className="font-medium text-ink hover:text-accent">
                {e.role} — {e.company}
              </Link>
              <p className="font-mono text-xs text-muted">{formatPeriod(e.startDate, e.endDate, e.current)}</p>
            </div>
            <DeleteButton action={deleteExperience.bind(null, e.id)} />
          </li>
        ))}
      </ul>
      {!items.length ? <p className="py-10 text-sm text-muted">No entries yet.</p> : null}
    </>
  );
}
