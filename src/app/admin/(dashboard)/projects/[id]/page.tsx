import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { getProjectForAdmin } from "@/services/projects";
import { deleteProject, saveProject } from "@/actions/admin/projects";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "@/components/admin/forms/ProjectForm";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Edit project" };

export default async function EditProject({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  await requireAdminPage();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const project = await getProjectForAdmin(id);
  if (!project) notFound();
  return (
    <>
      <AdminPageHeader
        title={project.title}
        back={{ href: "/admin/projects", label: "Projects" }}
        actions={
          <>
            <DeleteButton action={deleteProject.bind(null, project.id)} label="Delete project" />
            {project.published ? (
              <Link href={`/projects/${project.slug}`} target="_blank" className={buttonClass("outline", "sm")}>
                View live
              </Link>
            ) : null}
          </>
        }
      />
      <ProjectForm
        project={project}
        action={saveProject.bind(null, project.id)}
        notice={sp.created ? "Project created." : undefined}
      />
    </>
  );
}
