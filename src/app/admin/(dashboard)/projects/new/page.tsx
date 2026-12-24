import { requireAdminPage } from "@/lib/auth";
import { saveProject } from "@/actions/admin/projects";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "New project" };

export default async function NewProject() {
  await requireAdminPage();
  return (
    <>
      <AdminPageHeader title="New project" back={{ href: "/admin/projects", label: "Projects" }} />
      <ProjectForm project={null} action={saveProject.bind(null, null)} />
    </>
  );
}
