import { requireAdminPage } from "@/lib/auth";
import { getProfileForAdmin } from "@/services/profile";
import { saveProfile } from "@/actions/admin/profile";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { ProfileForm } from "@/components/admin/forms/ProfileForm";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  await requireAdminPage();
  const profile = await getProfileForAdmin();
  return (
    <>
      <AdminPageHeader title="Profile" description="Your name, introduction, about-page content, contact details and SEO defaults." />
      <ProfileForm profile={profile} action={saveProfile} />
    </>
  );
}
