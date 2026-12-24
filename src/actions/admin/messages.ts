"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import type { ActionState } from "@/lib/errors";
import { ContactMessage } from "@/models/ContactMessage";
import { adminAction, assertId } from "./guard";

export async function setMessageRead(id: string, read: boolean): Promise<ActionState> {
  const result = await adminAction(async () => {
    assertId(id);
    await ContactMessage.findByIdAndUpdate(id, { read });
    return { ok: true };
  });
  refresh();
  return result;
}

export async function deleteMessage(id: string): Promise<ActionState> {
  const result = await adminAction(async () => {
    assertId(id);
    await ContactMessage.findByIdAndDelete(id);
    return { ok: true };
  });
  if (result.ok) redirect("/admin/messages");
  return result;
}
