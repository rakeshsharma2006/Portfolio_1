"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard, PlaceholderCard } from "./ProjectCard";
import { staggerFast } from "@/lib/variants";
import type { Project } from "@/data/projects";

interface ProjectGridProps {
  projects: Project[];
  viewMode: "grid" | "list";
}

export function ProjectGrid({ projects, viewMode }: ProjectGridProps) {
  return (
    <div className="w-full">
      <motion.div
        layout
        variants={staggerFast}
        initial="hidden"
        animate="visible"
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
        }
      >
        <AnimatePresence mode="popLayout">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <ProjectCard project={project} variant={viewMode} index={idx} />
            </motion.div>
          ))}
          
          {/* Add placeholders if few projects */}
          {projects.length < 3 && viewMode === "grid" && (
            <>
              <PlaceholderCard key="p1" index={projects.length} />
              <PlaceholderCard key="p2" index={projects.length + 1} />
            </>
          )}
        </AnimatePresence>
      </motion.div>

      {projects.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-[var(--color-muted)] font-mono text-sm">
            No projects found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
