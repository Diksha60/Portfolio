"use client";

import { useState } from "react";
import type { CategoryDTO, PostDTO } from "@/types";
import type { ActionState } from "@/lib/errors";
import { AdminForm, FormSection, useFormResult } from "../AdminForm";
import { AArea, ACheck, ASelect, AText } from "../Fields";
import { ImageField } from "../ImageField";
import { TitleSlugFields } from "../SlugField";

function ContentEditor({ defaultValue }: { defaultValue: string }) {
  const state = useFormResult();
  const [value, setValue] = useState(state.values?.content ?? defaultValue);
  const words = value.split(/\s+/).filter(Boolean).length;
  return (
    <div className="flex flex-col gap-1.5 sm:col-span-2">
      <label htmlFor="content" className="text-sm font-medium text-ink">
        Content (Markdown)
      </label>
      <textarea
        id="content"
        name="content"
        rows={24}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-sm border border-rule bg-paper px-4 py-3 font-mono text-sm leading-relaxed focus:border-ink focus:outline-none"
        placeholder={"## A heading\n\nWrite in Markdown. Headings (##, ###) build the table of contents."}
      />
      <p className="flex justify-between text-xs text-muted">
        <span>
          Supports GitHub-flavoured Markdown: headings, lists, tables, code blocks with syntax highlighting. Raw HTML is
          stripped for safety.
        </span>
        <span className="shrink-0 font-mono">
          {words} words · ~{Math.max(1, Math.round(words / 225))} min
        </span>
      </p>
    </div>
  );
}

function toDateInput(iso: string | null | undefined) {
  return iso ? iso.slice(0, 10) : "";
}

export function PostForm({
  post,
  categories,
  action,
  notice,
}: {
  post: PostDTO | null;
  categories: CategoryDTO[];
  action: (p: ActionState, fd: FormData) => Promise<ActionState>;
  notice?: string;
}) {
  const p = post;
  return (
    <AdminForm action={action} submitLabel={p ? "Save post" : "Create post"} notice={notice}>
      <FormSection title="Article">
        <TitleSlugFields defaultTitle={p?.title} defaultSlug={p?.slug} basePath="/blog" />
        <AArea name="excerpt" label="Excerpt" rows={2} maxLength={320} defaultValue={p?.excerpt} hint="Shown on listings and as the fallback meta description." />
        <ContentEditor defaultValue={p?.content ?? ""} />
      </FormSection>

      <FormSection title="Publishing">
        <ASelect
          name="status"
          label="Status"
          defaultValue={p?.status ?? "draft"}
          options={[
            { value: "draft", label: "Draft" },
            { value: "published", label: "Published" },
          ]}
        />
        <AText name="publishedAt" label="Publish date" type="date" defaultValue={toDateInput(p?.publishedAt)} hint="Leave empty to use today when publishing." />
        <ASelect
          name="category"
          label="Category"
          defaultValue={p?.category?.id ?? ""}
          options={[{ value: "", label: "— None —" }, ...categories.map((c) => ({ value: c.id, label: c.name }))]}
          hint="Manage categories under Categories."
        />
        <AText name="tags" label="Tags" defaultValue={p?.tags.join(", ")} hint="Comma separated." />
        <ACheck name="featured" label="Featured" hint="Highlighted at the top of the blog page" defaultChecked={p?.featured ?? false} />
        <ImageField name="cover" label="Featured image" defaultValue={p?.cover} folder="blog" full />
      </FormSection>

      <FormSection title="SEO" description="Optional overrides. Defaults: title and excerpt.">
        <AText name="seo.title" label="SEO title" maxLength={70} defaultValue={p?.seo.title} full />
        <AArea name="seo.description" label="Meta description" rows={2} maxLength={170} defaultValue={p?.seo.description} />
        <AText name="seo.ogImage" label="Social share image URL" defaultValue={p?.seo.ogImage} full hint="Defaults to the featured image." />
      </FormSection>
    </AdminForm>
  );
}
