"use client";

import type { ProfileDTO } from "@/types";
import type { ActionState } from "@/lib/errors";
import { AdminForm, FormSection } from "../AdminForm";
import { AArea, ASelect, AText, NestedErrors } from "../Fields";
import { ImageField } from "../ImageField";

export function ProfileForm({ profile, action }: { profile: ProfileDTO; action: (p: ActionState, fd: FormData) => Promise<ActionState> }) {
  return (
    <AdminForm action={action} submitLabel="Save profile">
      <FormSection title="Identity" description="Shown in the hero, header, footer and structured data.">
        <AText name="name" label="Full name" defaultValue={profile.name} required />
        <AText name="designation" label="Designation" defaultValue={profile.designation} placeholder="Full-stack Engineer" />
        <AArea name="headline" label="Headline" rows={2} defaultValue={profile.headline} hint="One sentence on what you build and the problems you solve." />
        <AArea name="intro" label="Short introduction" rows={3} defaultValue={profile.intro} hint="Also used as the default meta description." />
        <ImageField name="avatar" label="Profile image" defaultValue={profile.avatar} full />
      </FormSection>

      <FormSection title="Availability & contact">
        <ASelect
          name="availability"
          label="Availability"
          defaultValue={profile.availability}
          options={[
            { value: "available", label: "Open to new work" },
            { value: "limited", label: "Limited availability" },
            { value: "unavailable", label: "Not taking new work" },
          ]}
        />
        <AText name="availabilityNote" label="Availability note" defaultValue={profile.availabilityNote} placeholder="from March" />
        <AText name="email" label="Public email" type="email" defaultValue={profile.email} />
        <AText name="location" label="Location" defaultValue={profile.location} />
        <AText name="timezone" label="Timezone" defaultValue={profile.timezone} hint="IANA name, e.g. Asia/Kathmandu" />
        <AText name="currentFocus" label="Currently" defaultValue={profile.currentFocus} />
        <AArea
          name="socials"
          label="Social links"
          rows={4}
          mono
          defaultValue={profile.socials.map((s) => `${s.label} | ${s.url}`).join("\n")}
          hint="One per line: Label | https://url"
        />
        <NestedErrors prefix="socials" />
        <AText name="resumeUrl" label="Résumé URL (optional)" defaultValue={profile.resumeUrl} full />
      </FormSection>

      <FormSection title="Home page: approach" description="The short 'How I work' section on the home page.">
        <AArea name="aboutPreview" label="Approach text" rows={5} defaultValue={profile.aboutPreview} hint="Separate paragraphs with a blank line. The first paragraph is set large." />
        <AArea
          name="principles"
          label="Principles"
          rows={4}
          mono
          defaultValue={profile.principles.map((p) => `${p.title} | ${p.body}`).join("\n")}
          hint="One per line: Title | Short explanation. Three works best."
        />
        <NestedErrors prefix="principles" />
      </FormSection>

      <FormSection title="About page" description="Markdown supported in every field. Empty sections are hidden.">
        <AArea name="about.introduction" label="Professional introduction" rows={4} defaultValue={profile.about.introduction} />
        <AArea name="about.background" label="Personal background" rows={5} defaultValue={profile.about.background} />
        <AArea name="about.philosophy" label="Development philosophy" rows={5} defaultValue={profile.about.philosophy} />
        <AArea name="about.journey" label="Career journey" rows={5} defaultValue={profile.about.journey} />
        <AArea name="about.interests" label="Technical interests" rows={4} defaultValue={profile.about.interests} />
        <AArea name="about.personal" label="Personal interests (optional)" rows={3} defaultValue={profile.about.personal} />
      </FormSection>

      <FormSection title="SEO" description="Defaults for the home page and site-wide metadata.">
        <AText name="seo.title" label="Site title" defaultValue={profile.seo.title} maxLength={70} hint="Defaults to “Name — Designation”." full />
        <AArea name="seo.description" label="Meta description" rows={2} maxLength={170} defaultValue={profile.seo.description} hint="Up to 170 characters. Defaults to the short introduction." />
        <AText name="seo.keywords" label="Keywords" defaultValue={profile.seo.keywords.join(", ")} full hint="Comma separated." />
        <AText name="seo.ogImage" label="Social share image URL (optional)" defaultValue={profile.seo.ogImage} full hint="1200×630. Leave empty to use the generated card." />
      </FormSection>
    </AdminForm>
  );
}
