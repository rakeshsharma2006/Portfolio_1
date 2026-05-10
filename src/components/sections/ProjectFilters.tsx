"use client";

import { motion } from "framer-motion";
import { Search, LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeLeft, fadeUp } from "@/lib/variants";
import {
  PROJECT_CATEGORY_LABELS,
  type ProjectCategory,
} from "@/data/projects";

type CategoryFilter = "all" | ProjectCategory;
type ViewMode = "grid" | "list";

interface ProjectFiltersProps {
  categories: ProjectCategory[];
  activeCategory: CategoryFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function ProjectFilters({
  categories,
  activeCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      {/* Category pills */}
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap gap-2"
      >
        {[
          { value: "all" as const, label: "All" },
          ...categories.map((category) => ({
            value: category,
            label: PROJECT_CATEGORY_LABELS[category],
          })),
        ].map((cat) => {
          const isActive = activeCategory === cat.value;
          return (
            <motion.button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
                isActive
                  ? "text-[#07070F] font-bold"
                  : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
              )}
              style={
                isActive
                  ? {
                      background: "var(--color-accent)",
                      boxShadow: "0 0 16px rgba(0,255,170,0.3)",
                    }
                  : {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--color-border)",
                    }
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              {cat.label}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Right side: search + view toggle */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="flex items-center gap-3 w-full sm:w-auto"
      >
        {/* Search */}
        <div className="relative flex-1 sm:flex-none sm:w-52">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: "var(--color-muted)" }}
          />
          <input
            type="text"
            placeholder="Search projects…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-[var(--radius-btn)] text-sm outline-none transition-all duration-200"
            style={{
              background: "rgba(13,13,26,0.8)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
            }}
            onFocus={(e) =>
              (e.currentTarget.style.borderColor = "rgba(0,255,170,0.3)")
            }
            onBlur={(e) =>
              (e.currentTarget.style.borderColor = "var(--color-border)")
            }
          />
        </div>

        {/* View mode */}
        <div
          className="flex items-center rounded-[var(--radius-btn)] overflow-hidden"
          style={{ border: "1px solid var(--color-border)" }}
        >
          {(["grid", "list"] as ViewMode[]).map((mode) => {
            const Icon = mode === "grid" ? LayoutGrid : List;
            const isActive = viewMode === mode;
            return (
              <motion.button
                key={mode}
                onClick={() => onViewModeChange(mode)}
                aria-label={`${mode} view`}
                className="p-2 transition-all duration-200 cursor-pointer"
                style={{
                  color: isActive ? "var(--color-accent)" : "var(--color-muted)",
                  background: isActive
                    ? "rgba(0,255,170,0.08)"
                    : "transparent",
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
