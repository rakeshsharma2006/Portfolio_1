"use client";

import { motion } from "framer-motion";
import { popIn } from "@/lib/variants";

type TechCategory = "frontend" | "backend" | "database" | "tools";

interface TechBadgeProps {
  name: string;
  category?: TechCategory;
  size?: "sm" | "md";
}

const CATEGORY_COLORS: Record<TechCategory, { color: string; bg: string }> = {
  frontend: { color: "rgba(0,255,170,0.85)", bg: "rgba(0,255,170,0.08)" },
  backend: { color: "rgba(255,200,50,0.85)", bg: "rgba(255,200,50,0.08)" },
  database: { color: "rgba(139,139,204,0.85)", bg: "rgba(139,139,204,0.08)" },
  tools: { color: "rgba(200,200,220,0.7)", bg: "rgba(200,200,220,0.05)" },
};

const TECH_CATEGORY_MAP: Record<string, TechCategory> = {
  Flutter: "frontend",
  Dart: "frontend",
  React: "frontend",
  "Next.js": "frontend",
  TypeScript: "frontend",
  TailwindCSS: "frontend",
  HTML: "frontend",
  CSS: "frontend",
  "Framer Motion": "frontend",
  "Node.js": "backend",
  "Express.js": "backend",
  "REST API": "backend",
  JWT: "backend",
  GraphQL: "backend",
  Firebase: "backend",
  Supabase: "backend",
  PostgreSQL: "database",
  SQLite: "database",
  MySQL: "database",
  MongoDB: "database",
  Redis: "database",
  Git: "tools",
  Postman: "tools",
  Docker: "tools",
  Figma: "tools",
};

function getTechCategory(name: string): TechCategory {
  return TECH_CATEGORY_MAP[name] ?? "tools";
}

export function TechBadge({ name, category, size = "md" }: TechBadgeProps) {
  const cat = category ?? getTechCategory(name);
  const { color, bg } = CATEGORY_COLORS[cat];

  return (
    <motion.span
      variants={popIn}
      className="inline-flex items-center gap-1.5 rounded-full font-mono font-medium whitespace-nowrap transition-all duration-200 cursor-default"
      style={{
        color,
        background: bg,
        border: `1px solid ${color}30`,
        padding: size === "sm" ? "2px 10px" : "4px 14px",
        fontSize: size === "sm" ? "11px" : "12px",
      }}
      whileHover={{
        scale: 1.06,
        boxShadow: `0 0 12px ${color}40`,
        y: -1,
      }}
      title={name}
    >
      {name}
    </motion.span>
  );
}
