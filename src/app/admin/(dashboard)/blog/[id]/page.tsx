import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { getPostForAdmin } from "@/services/posts";
import { listCategoriesForAdmin } from "@/services/categories";
import { deletePost, savePost } from "@/actions/admin/posts";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { PostForm } from "@/components/admin/forms/PostForm";
import { DeleteButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Edit post" };

export default async function EditPost({ params, searchParams }: PageProps<"/admin/blog/[id]">) {
  await requireAdminPage();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const [post, categories] = await Promise.all([getPostForAdmin(id), listCategoriesForAdmin()]);
  if (!post) notFound();
  return (
    <>
      <AdminPageHeader
        title={post.title}
        back={{ href: "/admin/blog", label: "Blog" }}
        actions={
          <>
            <DeleteButton action={deletePost.bind(null, post.id)} label="Delete post" />
            {post.status === "published" ? (
              <Link href={`/blog/${post.slug}`} target="_blank" className={buttonClass("outline", "sm")}>
                View live
              </Link>
            ) : null}
          </>
        }
      />
      <PostForm post={post} categories={categories} action={savePost.bind(null, post.id)} notice={sp.created ? "Post created." : undefined} />
    </>
  );
}
