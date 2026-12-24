import { requireAdminPage } from "@/lib/auth";
import { saveExperience } from "@/actions/admin/experience";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ExperienceForm } from "@/components/admin/forms/ExperienceForm";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Add experience" };

export default async function NewExperience() {
  await requireAdminPage();
  return (
    <>
      <AdminPageHeader title="Add experience" back={{ href: "/admin/experience", label: "Experience" }} />
      <ExperienceForm item={null} action={saveExperience.bind(null, null)} />
    </>
  );
}
