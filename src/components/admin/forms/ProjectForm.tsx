"use client";

import type { ProjectDTO } from "@/types";
import type { ActionState } from "@/lib/errors";
import { AdminForm, FormSection } from "../AdminForm";
import { AArea, ACheck, ASelect, AText } from "../Fields";
import { GalleryField, ImageField } from "../ImageField";
import { TitleSlugFields } from "../SlugField";

export function ProjectForm({
  project,
  action,
  notice,
}: {
  project: ProjectDTO | null;
  action: (p: ActionState, fd: FormData) => Promise<ActionState>;
  notice?: string;
}) {
  const p = project;
  return (
    <AdminForm action={action} submitLabel={p ? "Save project" : "Create project"} notice={notice}>
      <FormSection title="Basics">
        <TitleSlugFields defaultTitle={p?.title} defaultSlug={p?.slug} basePath="/projects" />
        <AArea name="summary" label="Summary" rows={2} maxLength={300} defaultValue={p?.summary} hint="One sentence shown on cards and as the fallback meta description." />
        <AText name="category" label="Category" defaultValue={p?.category} placeholder="Web application" />
        <ASelect
          name="kind"
          label="Project type (structured data)"
          defaultValue={p?.kind ?? "website"}
          options={[
            { value: "website", label: "Website" },
            { value: "application", label: "Software application" },
            { value: "library", label: "Library / package" },
            { value: "other", label: "Other" },
          ]}
          hint="Applications use the SoftwareApplication schema; everything else CreativeWork."
        />
        <AText name="technologies" label="Technologies" defaultValue={p?.technologies.join(", ")} full hint="Comma separated, in order of importance." />
        <AText name="year" label="Year" type="number" min={1990} max={2100} defaultValue={p?.year ?? ""} />
        <AText name="order" label="Sort order" type="number" defaultValue={p?.order ?? 0} hint="Lower numbers appear first." />
        <AText name="liveUrl" label="Live website URL" defaultValue={p?.liveUrl} placeholder="https://" />
        <AText name="repoUrl" label="Source code URL" defaultValue={p?.repoUrl} placeholder="https://github.com/…" />
        <div className="flex flex-wrap gap-8 sm:col-span-2">
          <ACheck name="published" label="Published" hint="Visible on the public site" defaultChecked={p?.published ?? false} />
          <ACheck name="featured" label="Featured" hint="Shown on the home page" defaultChecked={p?.featured ?? false} />
        </div>
      </FormSection>

      <FormSection title="Images">
        <ImageField name="thumbnail" label="Thumbnail (cards)" defaultValue={p?.thumbnail} full />
        <ImageField name="heroImage" label="Hero image (case study)" defaultValue={p?.heroImage} full />
        <GalleryField name="gallery" defaultValue={(p?.gallery ?? []).map((g) => [g.url, g.alt, g.caption].filter((x, i) => i === 0 || x).join(" | ")).join("\n")} />
      </FormSection>

      <FormSection title="Case study" description="Markdown supported. Empty sections are hidden on the page.">
        <AArea name="overview" label="Overview" rows={4} defaultValue={p?.overview} />
        <AArea name="problem" label="Problem statement" rows={4} defaultValue={p?.problem} />
        <AArea name="solution" label="Solution" rows={5} defaultValue={p?.solution} />
        <AArea name="role" label="My role" rows={3} defaultValue={p?.role} />
        <AArea name="features" label="Key features" rows={5} defaultValue={p?.features.join("\n")} hint="One per line." />
        <AArea name="challenges" label="Development challenges" rows={4} defaultValue={p?.challenges} />
        <AArea name="results" label="Results" rows={4} defaultValue={p?.results} hint="Only include outcomes you can verify." />
      </FormSection>

      <FormSection title="SEO" description="Optional overrides. Defaults: title and summary.">
        <AText name="seo.title" label="SEO title" maxLength={70} defaultValue={p?.seo.title} full />
        <AArea name="seo.description" label="Meta description" rows={2} maxLength={170} defaultValue={p?.seo.description} />
        <AText name="seo.ogImage" label="Social share image URL" defaultValue={p?.seo.ogImage} full hint="Defaults to the hero image." />
      </FormSection>
    </AdminForm>
  );
}
