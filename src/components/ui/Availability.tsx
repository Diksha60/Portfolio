import type { Availability as A } from "@/types";
import { cn } from "@/lib/utils";

const LABELS: Record<A, string> = {
  available: "Open to new work",
  limited: "Limited availability",
  unavailable: "Not taking new work",
};

export function AvailabilityBadge({ status, note, className }: { status: A; note?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "size-2 shrink-0 rounded-full",
          status === "available" && "animate-pulse-dot bg-accent",
          status === "limited" && "bg-accent/60",
          status === "unavailable" && "bg-muted",
        )}
      />
      <span>
        {LABELS[status]}
        {note ? <span className="text-muted"> — {note}</span> : null}
      </span>
    </span>
  );
}
