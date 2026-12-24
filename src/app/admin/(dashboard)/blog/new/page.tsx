import { requireAdminPage } from "@/lib/auth";
import { listCategoriesForAdmin } from "@/services/categories";
import { savePost } from "@/actions/admin/posts";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { PostForm } from "@/components/admin/forms/PostForm";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "New post" };

export default async function NewPost() {
  await requireAdminPage();
  const categories = await listCategoriesForAdmin();
  return (
    <>
      <AdminPageHeader title="New post" back={{ href: "/admin/blog", label: "Blog" }} />
      <PostForm post={null} categories={categories} action={savePost.bind(null, null)} />
    </>
  );
}
