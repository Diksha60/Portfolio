import type { CSSProperties } from "react";

/**
 * Masked line-by-line reveal for display headings. Pure CSS so it paints
 * immediately (no hydration wait → no LCP penalty). Disabled under
 * prefers-reduced-motion by the global rule.
 */
export function TextReveal({ lines, className, delay = 0 }: { lines: string[]; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <span
            className="animate-line-up block"
            style={{ animationDelay: `${delay + i * 80}ms` } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
