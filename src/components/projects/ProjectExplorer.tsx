"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useMemo, useState } from "react";
import type { ProjectCard } from "@/types";
import { toneFor } from "@/constants/tones";
import { cn } from "@/lib/utils";
import { ProjectGallery } from "./ProjectTile";

function matches(p: ProjectCard, q: string) {
  if (!q) return true;
  const hay = `${p.title} ${p.summary} ${p.category} ${p.technologies.join(" ")}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((term) => hay.includes(term));
}

/**
 * Client-side filtering over the (small) published project list.
 * Filter state lives in the URL so filtered views are shareable.
 */
export function ProjectExplorer({ projects }: { projects: ProjectCard[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const deferredQuery = useDeferredValue(query);
  const category = params.get("category") ?? "";
  const tech = params.get("tech") ?? "";

  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category).filter(Boolean))].sort(),
    [projects],
  );
  const technologies = useMemo(
    () => [...new Set(projects.flatMap((p) => p.technologies))].sort((a, b) => a.localeCompare(b)),
    [projects],
  );

  const filtered = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      (!tech || p.technologies.includes(tech)) &&
      matches(p, deferredQuery.trim()),
  );

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function onSearch(value: string) {
    setQuery(value);
    const next = new URLSearchParams(params.toString());
    if (value.trim()) next.set("q", value.trim());
    else next.delete("q");
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  }

  const hasFilters = Boolean(category || tech || query);

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p id="cat-label" className="sr-only">
            Filter by category
          </p>
          <div role="group" aria-labelledby="cat-label" className="flex flex-wrap gap-2">
            {["", ...categories].map((c) => {
              const active = category === c;
              return (
                <button
                  key={c || "all"}
                  type="button"
                  data-tone={c ? toneFor(c) : "coral"}
                  aria-pressed={active}
                  onClick={() => setParam("category", c)}
                  className={cn(
                    "min-h-11 rounded-full px-4 py-2 text-base transition-colors",
                    active ? "bg-tone font-medium text-paper" : "bg-tone-tint text-tone hover:bg-tone hover:text-paper",
                  )}
                >
                  {c || "All"}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5">
          <label className="relative flex-1">
            <span className="sr-only">Search projects</span>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search projects"
              className="h-11 w-full rounded-full border border-rule-strong bg-transparent pr-4 pl-10 text-base placeholder:text-muted focus:border-tone focus:outline-2 focus:outline-offset-0 focus:outline-tone"
            />
          </label>
          <label className="sm:w-48">
            <span className="sr-only">Filter by technology</span>
            <select
              value={tech}
              onChange={(e) => setParam("tech", e.target.value)}
              className="h-11 w-full rounded-full border border-rule-strong bg-paper px-4 text-base text-ink focus:border-tone focus:outline-2 focus:outline-offset-0 focus:outline-tone"
            >
              <option value="">All technologies</option>
              {technologies.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-base text-muted">
        <p role="status" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              router.replace(pathname, { scroll: false });
            }}
            className="inline-flex items-center gap-1 hover:text-ink"
          >
            <X aria-hidden className="size-3.5" /> Clear filters
          </button>
        ) : null}
      </div>

      <div className="mt-12">
        {filtered.length ? (
          <ProjectGallery projects={filtered} />
        ) : (
          <p className="py-24 text-center text-lg text-muted">Nothing matches that yet. Try another word, or clear the filters.</p>
        )}
      </div>
    </div>
  );
}
