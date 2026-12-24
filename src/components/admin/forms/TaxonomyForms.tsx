"use client";

import Link from "next/link";
import type { CategoryDTO, CertificationDTO, EducationDTO, SkillDTO } from "@/types";
import type { ActionState } from "@/lib/errors";
import { SKILL_GROUPS } from "@/constants/skills";
import { AdminForm, FormSection } from "../AdminForm";
import { AArea, ASelect, AText } from "../Fields";

type Action = (p: ActionState, fd: FormData) => Promise<ActionState>;

function Cancel({ href, editing }: { href: string; editing: boolean }) {
  return editing ? (
    <Link href={href} className="text-xs text-muted hover:text-ink sm:col-span-2">
      Cancel editing
    </Link>
  ) : null;
}

export function SkillForm({ item, action }: { item: SkillDTO | null; action: Action }) {
  return (
    <AdminForm action={action} submitLabel={item ? "Save skill" : "Add skill"}>
      <FormSection title={item ? "Edit skill" : "Add a skill"} description="The note replaces progress bars — e.g. “daily”, “5 yrs”, “production”.">
        <AText name="name" label="Name" defaultValue={item?.name} required />
        <ASelect name="group" label="Group" defaultValue={item?.group ?? "frontend"} options={SKILL_GROUPS.map((g) => ({ value: g.value, label: g.label }))} />
        <AText name="note" label="Note" defaultValue={item?.note} maxLength={60} />
        <AText name="order" label="Sort order" type="number" defaultValue={item?.order ?? 0} />
        <Cancel href="/admin/skills" editing={Boolean(item)} />
      </FormSection>
    </AdminForm>
  );
}

export function CategoryForm({ item, action }: { item: CategoryDTO | null; action: Action }) {
  return (
    <AdminForm action={action} submitLabel={item ? "Save category" : "Add category"}>
      <FormSection title={item ? "Edit category" : "Add a category"}>
        <AText name="name" label="Name" defaultValue={item?.name} required />
        <AText name="slug" label="Slug" defaultValue={item?.slug} hint="Leave empty to generate from the name." />
        <AArea name="description" label="Description" rows={2} defaultValue={item?.description} />
        <Cancel href="/admin/categories" editing={Boolean(item)} />
      </FormSection>
    </AdminForm>
  );
}

export function EducationForm({ item, action }: { item: EducationDTO | null; action: Action }) {
  return (
    <AdminForm action={action} submitLabel={item ? "Save" : "Add education"}>
      <FormSection title={item ? "Edit education" : "Add education"}>
        <AText name="qualification" label="Qualification" defaultValue={item?.qualification} required />
        <AText name="field" label="Field of study" defaultValue={item?.field} />
        <AText name="institution" label="Institution" defaultValue={item?.institution} required full />
        <AText name="startYear" label="Start year" type="number" defaultValue={item?.startYear ?? ""} />
        <AText name="endYear" label="End year" type="number" defaultValue={item?.endYear ?? ""} />
        <AArea name="description" label="Notes (optional)" rows={2} defaultValue={item?.description} />
        <AText name="order" label="Sort order" type="number" defaultValue={item?.order ?? 0} />
        <Cancel href="/admin/education" editing={Boolean(item)} />
      </FormSection>
    </AdminForm>
  );
}

export function CertificationForm({ item, action }: { item: CertificationDTO | null; action: Action }) {
  return (
    <AdminForm action={action} submitLabel={item ? "Save" : "Add"}>
      <FormSection title={item ? "Edit entry" : "Add a certification or achievement"}>
        <AText name="name" label="Name" defaultValue={item?.name} required full />
        <AText name="issuer" label="Issuer / organisation" defaultValue={item?.issuer} />
        <ASelect
          name="kind"
          label="Type"
          defaultValue={item?.kind ?? "certification"}
          options={[
            { value: "certification", label: "Certification" },
            { value: "achievement", label: "Achievement" },
          ]}
        />
        <AText name="date" label="Date" type="date" defaultValue={item?.date ? item.date.slice(0, 10) : ""} />
        <AText name="credentialUrl" label="Credential URL" defaultValue={item?.credentialUrl} placeholder="https://" />
        <AArea name="description" label="Description (optional)" rows={2} defaultValue={item?.description} />
        <Cancel href="/admin/certifications" editing={Boolean(item)} />
      </FormSection>
    </AdminForm>
  );
}
