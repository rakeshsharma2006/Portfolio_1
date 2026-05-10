"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { fadeDown, staggerContainer } from "@/lib/variants";
import { ProjectFilters } from "@/components/sections/ProjectFilters";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import {
  getAllProjects,
  getProjectCategories,
  type ProjectCategory,
} from "@/data/projects";

type CategoryFilter = "all" | ProjectCategory;

export default function ProjectsPage() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const allProjects = useMemo(() => getAllProjects(), []);
  const projectCategories = useMemo(() => getProjectCategories(), []);

  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [allProjects, category, searchQuery]);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="min-h-screen px-6 pt-32 pb-20"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <motion.div variants={fadeDown} className="space-y-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--color-text)]">
            My <span className="text-[var(--color-accent)] glow-text-accent">Work</span>
          </h1>
          <p className="text-lg text-[var(--color-muted)] leading-relaxed">
            A collection of things I&apos;ve built, shipped and obsessed over.
            From experimental MVPs to production-ready platforms.
          </p>
        </motion.div>

        {/* Filters */}
        <ProjectFilters
          categories={projectCategories}
          activeCategory={category}
          onCategoryChange={setCategory}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Grid */}
        <ProjectGrid projects={filteredProjects} viewMode={viewMode} />
      </div>
    </motion.div>
  );
}
