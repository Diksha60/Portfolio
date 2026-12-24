import { cn } from "@/lib/utils";

export function TechList({ items, className, max }: { items: string[]; className?: string; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  if (!items.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted", className)}>
      {shown.map((t) => (
        <li key={t} className="after:ml-3 after:text-rule-strong after:content-['/'] last:after:content-none">
          {t}
        </li>
      ))}
      {rest > 0 ? <li>+{rest}</li> : null}
    </ul>
  );
}
