import { cn } from "@/lib/utils";

export type AvailabilityStatus = "available" | "busy" | "limited";

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
  className?: string;
}

const STATUS_CONFIG: Record<
  AvailabilityStatus,
  {
    label: string;
    dotClassName: string;
    className: string;
  }
> = {
  available: {
    label: "Available for Work",
    dotClassName: "bg-[var(--color-accent)] pulse-dot",
    className:
      "border-[rgba(0,255,170,0.28)] bg-[rgba(0,255,170,0.09)] text-[var(--color-accent)]",
  },
  busy: {
    label: "Currently Booked",
    dotClassName: "bg-red-400",
    className: "border-red-400/25 bg-red-400/10 text-red-300",
  },
  limited: {
    label: "Limited Availability",
    dotClassName: "bg-[var(--color-gold)]",
    className:
      "border-[rgba(255,200,50,0.25)] bg-[rgba(255,200,50,0.1)] text-[var(--color-gold)]",
  },
};

export function AvailabilityBadge({ status, className }: AvailabilityBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-semibold",
        config.className,
        className
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", config.dotClassName)} />
      {config.label}
    </span>
  );
}
