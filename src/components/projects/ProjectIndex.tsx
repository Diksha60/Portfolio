"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import type { ProjectCard } from "@/types";
import { toneFor } from "@/constants/tones";
import { Img } from "@/components/ui/Img";
import { TechList } from "@/components/ui/Tag";
import { ProjectLinks } from "./ProjectLinks";

/**
 * Project index. On fine-pointer devices a thumbnail follows the
 * cursor over the hovered row; on touch devices each row shows its thumbnail inline.
 */
export function ProjectIndex({ projects }: { projects: ProjectCard[] }) {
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
        className="relative space-y-3"
      >
        {projects.map((p, i) => (
          <li
            key={p.id}
            data-tone={toneFor(p.category)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className="group relative on-tone grid gap-x-8 rounded-3xl p-6 md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-8">
              <h3 className="font-display text-3xl leading-tight text-ink md:text-4xl">
                <Link
                  href={`/projects/${p.slug}`}
                  className="after:absolute after:inset-0 after:content-[''] after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-tone transition-colors group-hover:text-tone"
                >
                  {p.title}
                </Link>
              </h3>
              <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-muted">{p.summary}</p>
              <TechList items={p.technologies} max={5} className="mt-4" />
            </div>
            <div className="mt-5 flex flex-col gap-3 md:col-span-4 md:mt-0 md:items-end md:pt-2 md:text-right">
              <p className="text-sm font-medium text-tone">
                {[p.category, p.year].filter(Boolean).join(", ")}
              </p>
              <ProjectLinks project={p} details={false} />
            </div>
            {p.thumbnail?.url ? (
              <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl md:hidden">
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
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-surface shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)]">
              <Img src={current.thumbnail.url} alt="" fill sizes="340px" className="object-cover" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
