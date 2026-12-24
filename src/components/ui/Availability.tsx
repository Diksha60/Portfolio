import type { Availability as A } from "@/types";
import { cn } from "@/lib/utils";

const LABELS: Record<A, string> = {
  available: "Open to new work",
  limited: "Limited availability",
  unavailable: "Not taking new work",
};

export function AvailabilityBadge({
  status,
  note,
  className,
  inherit = false,
}: {
  status: A;
  note?: string;
  className?: string;
  /** Use the surrounding text colour for the dot, for strongly coloured backgrounds. */
  inherit?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "size-2.5 shrink-0 rounded-full bg-current",
          status === "available" && "animate-pulse-dot",
          !inherit && status === "available" && "text-leaf",
          !inherit && status === "limited" && "text-sun",
          !inherit && status === "unavailable" && "text-muted",
        )}
      />
      <span>
        {LABELS[status]}
        {note ? <span className="text-muted"> — {note}</span> : null}
      </span>
    </span>
  );
}
