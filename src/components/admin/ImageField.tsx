"use client";

import { ImageUp, Loader2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useFormResult } from "./AdminForm";

export async function uploadImage(file: File, folder = "uploads"): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !json.url) throw new Error(json.error ?? "Upload failed.");
  return json.url;
}

/** URL + alt text with optional upload. Submits as `${name}.url` and `${name}.alt`. */
export function ImageField({
  name,
  label,
  defaultValue,
  folder,
  full,
}: {
  name: string;
  label: string;
  defaultValue?: { url: string; alt: string } | null;
  folder?: string;
  full?: boolean;
}) {
  const state = useFormResult();
  const [url, setUrl] = useState(state.values?.[`${name}.url`] ?? defaultValue?.url ?? "");
  const [alt, setAlt] = useState(state.values?.[`${name}.alt`] ?? defaultValue?.alt ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const fieldError = state.fieldErrors?.[`${name}.url`]?.[0];

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      setUrl(await uploadImage(file, folder));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className={cn("flex flex-col gap-2", full && "sm:col-span-2")}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="flex gap-4">
        <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-sm border border-rule bg-surface">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element -- admin preview of arbitrary URLs
            <img src={url} alt="" className="size-full object-cover" />
          ) : (
            <ImageUp aria-hidden className="size-5 text-muted" />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <label htmlFor={`${id}-url`} className="sr-only">
            {label} URL
          </label>
          <input
            id={`${id}-url`}
            name={`${name}.url`}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://… or /path.jpg"
            aria-invalid={fieldError ? true : undefined}
            className="h-9 w-full rounded-sm border border-rule bg-paper px-3 text-sm focus:border-ink focus:outline-none aria-[invalid=true]:border-accent"
          />
          <label htmlFor={`${id}-alt`} className="sr-only">
            {label} alt text
          </label>
          <input
            id={`${id}-alt`}
            name={`${name}.alt`}
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="Alt text — describe the image"
            className="h-9 w-full rounded-sm border border-rule bg-paper px-3 text-sm focus:border-ink focus:outline-none"
          />
          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent disabled:opacity-50"
            >
              {busy ? <Loader2 aria-hidden className="size-3.5 animate-spin" /> : <ImageUp aria-hidden className="size-3.5" />}
              {busy ? "Uploading…" : "Upload image"}
            </button>
            {url ? (
              <button type="button" onClick={() => setUrl("")} className="inline-flex items-center gap-1 text-muted hover:text-ink">
                <X aria-hidden className="size-3.5" /> Remove
              </button>
            ) : null}
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
          </div>
          {error || fieldError ? <p className="text-xs text-accent">{error ?? fieldError}</p> : null}
        </div>
      </div>
    </div>
  );
}

/** One image per line as "url | alt | caption", with an upload button that appends a line. */
export function GalleryField({ name, defaultValue }: { name: string; defaultValue: string }) {
  const state = useFormResult();
  const [value, setValue] = useState(state.values?.[name] ?? defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const errs = Object.entries(state.fieldErrors ?? {}).filter(([k]) => k.startsWith(`${name}.`));

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError(null);
    try {
      const urls: string[] = [];
      for (const f of Array.from(files)) urls.push(await uploadImage(f));
      setValue((v) => [v.trim(), ...urls.map((u) => `${u} | `)].filter(Boolean).join("\n"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-1.5 sm:col-span-2">
      <label htmlFor={name} className="text-sm font-medium text-ink">
        Gallery
      </label>
      <textarea
        id={name}
        name={name}
        rows={5}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-sm border border-rule bg-paper px-3 py-2.5 font-mono text-sm leading-relaxed focus:border-ink focus:outline-none"
        placeholder="https://…/shot.png | Alt text | Optional caption"
      />
      <div className="flex items-center justify-between gap-3 text-xs">
        <p className="text-muted">One image per line: url | alt text | caption</p>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent disabled:opacity-50"
        >
          {busy ? <Loader2 aria-hidden className="size-3.5 animate-spin" /> : <ImageUp aria-hidden className="size-3.5" />}
          {busy ? "Uploading…" : "Upload images"}
        </button>
        <input ref={fileRef} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="hidden" onChange={(e) => onFiles(e.target.files)} />
      </div>
      {error ? <p className="text-xs text-accent">{error}</p> : null}
      {errs.length ? <p className="text-xs text-accent">Line {Number(errs[0][0].split(".")[1]) + 1}: {errs[0][1]?.[0]}</p> : null}
    </div>
  );
}
