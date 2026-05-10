import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface StatusBadgeProps {
  status: Project["status"];
  className?: string;
}

const STATUS_CONFIG: Record<
  Project["status"],
  { label: string; dot: string; color: string; bg: string }
> = {
  "Production MVP": {
    label: "Production MVP",
    dot: "#00FFAA",
    color: "rgba(0,255,170,0.9)",
    bg: "rgba(0,255,170,0.1)",
  },
  live: {
    label: "Live",
    dot: "#00FFAA",
    color: "rgba(0,255,170,0.9)",
    bg: "rgba(0,255,170,0.1)",
  },
  "in-progress": {
    label: "In Progress",
    dot: "#FFC832",
    color: "rgba(255,200,50,0.9)",
    bg: "rgba(255,200,50,0.1)",
  },
  archived: {
    label: "Archived",
    dot: "#8B8BCC",
    color: "rgba(139,139,204,0.9)",
    bg: "rgba(139,139,204,0.1)",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        className
      )}
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          background: cfg.dot,
          boxShadow: `0 0 6px ${cfg.dot}`,
          animation:
            status === "live" || status === "Production MVP"
              ? "pulse-dot 2s ease-in-out infinite"
              : undefined,
        }}
      />
      {cfg.label}
    </span>
  );
}
