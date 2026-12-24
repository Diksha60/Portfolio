import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { getExperienceForAdmin } from "@/services/experience";
import { deleteExperience, saveExperience } from "@/actions/admin/experience";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";
import { DeleteButton } from "@/components/admin/ActionButtons";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Edit experience" };

export default async function EditExperience({ params }: PageProps<"/admin/experience/[id]">) {
  await requireAdminPage();
  const { id } = await params;
  const item = await getExperienceForAdmin(id);
  if (!item) notFound();
  return (
    <>
      <AdminPageHeader
        title={`${item.role} — ${item.company}`}
        back={{ href: "/admin/experience", label: "Experience" }}
        actions={<DeleteButton action={deleteExperience.bind(null, item.id)} label="Delete entry" />}
      />
      <ExperienceForm item={item} action={saveExperience.bind(null, item.id)} />
    </>
  );
}
