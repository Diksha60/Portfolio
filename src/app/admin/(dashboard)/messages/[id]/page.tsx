import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth";
import { getMessage } from "@/services/messages";
import { deleteMessage, setMessageRead } from "@/actions/admin/messages";
import { formatDate } from "@/lib/utils";
import { connectDB } from "@/lib/db";
import { ContactMessage } from "@/models/ContactMessage";
import { AdminPageHeader } from "@/components/admin/PageHeader";
import { DeleteButton, ToggleButton } from "@/components/admin/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Admin is personal and always dynamic: blocking navigation is intended. */
export const instant = false;

export const metadata = { title: "Message" };

export default async function MessageDetail({ params }: PageProps<"/admin/messages/[id]">) {
  await requireAdminPage();
  const { id } = await params;
  const message = await getMessage(id);
  if (!message) notFound();
  // Opening a message marks it read.
  if (!message.read) {
    await connectDB();
    await ContactMessage.updateOne({ _id: message.id }, { read: true });
  }
  const reply = `mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`;
  return (
    <>
      <AdminPageHeader
        title={message.subject}
        back={{ href: "/admin/messages", label: "Messages" }}
        actions={
          <>
            <ToggleButton action={setMessageRead.bind(null, message.id, false)} on={false} onLabel="" offLabel="Mark unread" />
            <DeleteButton action={deleteMessage.bind(null, message.id)} />
            <a href={reply} className={buttonClass("primary", "sm")}>
              Reply by email
            </a>
          </>
        }
      />
      <dl className="grid gap-4 border-y border-rule py-5 text-sm sm:grid-cols-3">
        <div>
          <dt className="eyebrow mb-1">From</dt>
          <dd>{message.name}</dd>
        </div>
        <div>
          <dt className="eyebrow mb-1">Email</dt>
          <dd className="break-all">{message.email}</dd>
        </div>
        <div>
          <dt className="eyebrow mb-1">Received</dt>
          <dd>{formatDate(message.createdAt)}</dd>
        </div>
      </dl>
      <p className="mt-8 max-w-prose text-[0.95rem] leading-relaxed whitespace-pre-wrap text-ink">{message.message}</p>
    </>
  );
}
