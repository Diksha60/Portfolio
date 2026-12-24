"use client";

import type { ExperienceDTO } from "@/types";
import type { ActionState } from "@/lib/errors";
import { AdminForm, FormSection } from "../AdminForm";
import { AArea, ACheck, AText } from "../Fields";

const d = (iso: string | null | undefined) => (iso ? iso.slice(0, 10) : "");

export function ExperienceForm({ item, action }: { item: ExperienceDTO | null; action: (p: ActionState, fd: FormData) => Promise<ActionState> }) {
  const e = item;
  return (
    <AdminForm action={action} submitLabel={e ? "Save" : "Add experience"}>
      <FormSection title="Role">
        <AText name="role" label="Position" defaultValue={e?.role} required />
        <AText name="company" label="Company" defaultValue={e?.company} required />
        <AText name="companyUrl" label="Company website" defaultValue={e?.companyUrl} placeholder="https://" />
        <AText name="location" label="Location" defaultValue={e?.location} placeholder="Kathmandu / Remote" />
        <AText name="employmentType" label="Employment type" defaultValue={e?.employmentType ?? "Full-time"} />
        <AText name="order" label="Sort order (tie-breaker)" type="number" defaultValue={e?.order ?? 0} />
      </FormSection>
      <FormSection title="Employment period" description="Entries are listed with current roles first, then by start date.">
        <AText name="startDate" label="Start date" type="date" defaultValue={d(e?.startDate)} required />
        <AText name="endDate" label="End date" type="date" defaultValue={d(e?.endDate)} hint="Leave empty if current." />
        <div className="sm:col-span-2">
          <ACheck name="current" label="I currently work here" defaultChecked={e?.current ?? false} />
        </div>
      </FormSection>
      <FormSection title="Details">
        <AArea name="summary" label="Short description" rows={3} defaultValue={e?.summary} />
        <AArea name="responsibilities" label="Key responsibilities" rows={5} defaultValue={e?.responsibilities.join("\n")} hint="One per line. The first two appear on the home page." />
        <AArea name="achievements" label="Achievements" rows={4} defaultValue={e?.achievements.join("\n")} hint="One per line. Only what you can stand behind." />
        <AText name="technologies" label="Technologies" defaultValue={e?.technologies.join(", ")} full hint="Comma separated." />
      </FormSection>
    </AdminForm>
  );
}
