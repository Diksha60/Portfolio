import Link from "next/link";
import { Fragment } from "react";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail. JSON-LD for it is emitted by the page's JsonLd graph. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={item.path}>
              <li className={last ? "max-w-[28ch] truncate text-ink" : undefined}>
                {last ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <Link href={item.path} className="link-underline hover:text-ink">
                    {item.name}
                  </Link>
                )}
              </li>
              {!last ? (
                <li aria-hidden className="text-rule-strong">
                  /
                </li>
              ) : null}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
