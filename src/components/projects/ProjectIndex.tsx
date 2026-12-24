"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import type { ProjectCard } from "@/types";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { ProjectLinks } from "./ProjectLinks";

/**
 * Numbered project index. On fine-pointer devices a thumbnail follows the
 * cursor over the hovered row; on touch devices each row shows its thumbnail inline.
 */
export function ProjectIndex({ projects, startIndex = 0 }: { projects: ProjectCard[]; startIndex?: number }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  const current = active !== null ? projects[active] : null;

  return (
    <div className="relative">
      <ol
        ref={listRef}
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
        className="relative border-t border-rule"
      >
        {projects.map((p, i) => (
          <li
            key={p.id}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="group relative grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-rule py-7 transition-colors md:grid-cols-12 md:gap-x-8 md:py-9"
          >
            <span className="pt-1.5 font-mono text-xs text-muted transition-colors group-hover:text-accent md:col-span-1">
              {String(startIndex + i + 1).padStart(2, "0")}
            </span>
            <div className="md:col-span-6">
              <h3 className="font-display text-3xl leading-tight text-ink md:text-4xl">
                <Link
                  href={`/projects/${p.slug}`}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:italic"
                >
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-muted">{p.summary}</p>
              <TechList items={p.technologies} max={5} className="mt-4" />
            </div>
            <div className="col-start-2 mt-5 flex flex-col gap-3 md:col-span-3 md:col-start-auto md:mt-0 md:pt-2">
              <p className="font-mono text-xs text-muted">
                {p.category}
                {p.category && p.year ? " · " : null}
                {p.year}
              </p>
              <ProjectLinks project={p} details={false} />
            </div>
            {p.thumbnail?.url ? (
              <div className="relative col-span-2 mt-6 aspect-[16/10] overflow-hidden border border-rule md:hidden">
                <Img src={p.thumbnail.url} alt={p.thumbnail.alt || p.title} fill sizes="100vw" className="object-cover" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>

      {/* Cursor-following preview (desktop, fine pointer only) */}
      <AnimatePresence>
        {current?.thumbnail?.url ? (
          <motion.div
            key="preview"
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 hidden w-[340px] md:block"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-surface shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)]">
              <Img src={current.thumbnail.url} alt="" fill sizes="340px" className="object-cover" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
