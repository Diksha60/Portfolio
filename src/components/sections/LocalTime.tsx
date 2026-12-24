"use client";

import { useEffect, useState } from "react";

/** Live local time in the owner's timezone. Renders after mount to avoid hydration mismatch. */
export function LocalTime({ timezone }: { timezone: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone,
      timeZoneName: "short",
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timezone]);
  return <time suppressHydrationWarning>{now ?? "—"}</time>;
}
