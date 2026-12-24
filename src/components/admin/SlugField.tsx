"use client";

import { useState } from "react";
import { slugify } from "@/lib/utils";
import { useFormResult } from "./AdminForm";

/** Title + slug pair: slug follows the title until edited by hand. */
export function TitleSlugFields({
  titleLabel = "Title",
  defaultTitle = "",
  defaultSlug = "",
  basePath,
}: {
  titleLabel?: string;
  defaultTitle?: string;
  defaultSlug?: string;
  basePath: string;
}) {
  const state = useFormResult();
  const [title, setTitle] = useState(state.values?.title ?? defaultTitle);
  const [manualSlug, setManualSlug] = useState(state.values?.slug ?? defaultSlug);
  const [touched, setTouched] = useState(Boolean(state.values?.slug ?? defaultSlug));
  const slug = touched ? manualSlug : slugify(title);

  const input =
    "h-10 w-full rounded-sm border border-rule bg-paper px-3 text-[0.95rem] focus:border-ink focus:outline-none aria-[invalid=true]:border-accent";
  const titleErr = state.fieldErrors?.title?.[0];
  const slugErr = state.fieldErrors?.slug?.[0];
  return (
    <>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="title" className="text-sm font-medium text-ink">
          {titleLabel}
        </label>
        <input id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={titleErr ? true : undefined} className={input} required />
        {titleErr ? <p className="text-xs text-accent">{titleErr}</p> : null}
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="slug" className="text-sm font-medium text-ink">
          URL slug
        </label>
        <div className="flex items-center rounded-sm border border-rule focus-within:border-ink">
          <span className="pl-3 font-mono text-xs text-muted">{basePath}/</span>
          <input
            id="slug"
            name="slug"
            value={slug}
            onChange={(e) => {
              setTouched(true);
              setManualSlug(e.target.value);
            }}
            aria-invalid={slugErr ? true : undefined}
            className="h-10 min-w-0 flex-1 bg-transparent px-1 font-mono text-sm focus:outline-none"
          />
        </div>
        {slugErr ? (
          <p className="text-xs text-accent">{slugErr}</p>
        ) : (
          <p className="text-xs text-muted">Changing the slug of a published page breaks existing links to it.</p>
        )}
      </div>
    </>
  );
}
