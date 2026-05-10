import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface CategoryBadgeProps {
  category: Project["category"];
  className?: string;
}

const CATEGORY_CONFIG: Record<
  Project["category"],
  { label: string; color: string; bg: string }
> = {
  "Gaming / Tournament Platform": {
    label: "Gaming / Tournament Platform",
    color: "rgba(0,255,170,0.9)",
    bg: "rgba(0,255,170,0.08)",
  },
  mobile: {
    label: "Mobile",
    color: "rgba(0,255,170,0.9)",
    bg: "rgba(0,255,170,0.1)",
  },
  web: {
    label: "Web",
    color: "rgba(139,139,204,0.9)",
    bg: "rgba(139,139,204,0.1)",
  },
  fullstack: {
    label: "Full Stack",
    color: "rgba(255,200,50,0.9)",
    bg: "rgba(255,200,50,0.1)",
  },
  gaming: {
    label: "Gaming",
    color: "rgba(0,255,170,0.9)",
    bg: "rgba(0,255,170,0.08)",
  },
  saas: {
    label: "SaaS",
    color: "rgba(255,200,50,0.9)",
    bg: "rgba(255,200,50,0.08)",
  },
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const cfg = CATEGORY_CONFIG[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold font-mono tracking-wider uppercase",
        className
      )}
      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}
    >
      {cfg.label}
    </span>
  );
}
