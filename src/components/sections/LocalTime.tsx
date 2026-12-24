"use client";

import { useEffect, useState } from "react";

/**
 * Live local time in the owner's timezone. Renders after mount to avoid a hydration
 * mismatch; until then the line keeps its height but shows nothing.
 */
export function LocalTime({
  timezone,
  before = "",
  after = "",
}: {
  timezone: string;
  before?: string;
  after?: string;
}) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timezone]);
  if (!now) return <span aria-hidden>&nbsp;</span>;
  return (
    <>
      {before}
      <time>{now}</time>
      {after}
    </>
  );
}
