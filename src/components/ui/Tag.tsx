import { cn } from "@/lib/utils";

export function TechList({ items, className, max }: { items: string[]; className?: string; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  if (!items.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5 text-sm", className)}>
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-rule bg-paper px-3 py-1 text-ink-soft">
          {t}
        </li>
      ))}
      {rest > 0 ? <li className="px-1.5 py-1 text-muted">+{rest} more</li> : null}
    </ul>
  );
}
