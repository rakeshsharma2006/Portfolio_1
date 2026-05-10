"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/variants";
import { ProjectCard, PlaceholderCard } from "./ProjectCard";
import { getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featured = getFeaturedProjects();

  return (
    <section ref={ref} className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div>
            <span className="text-xs font-mono tracking-widest uppercase px-4 py-1.5 rounded-full border border-[var(--color-border)] text-[var(--color-muted)]">
              Featured Work
            </span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold" style={{ color: "var(--color-text)" }}>
              Things I&apos;ve{" "}
              <span
                className="relative inline-block"
                style={{ color: "var(--color-accent)" }}
              >
                Built
                <span
                  className="absolute left-0 -bottom-1 w-full h-0.5 rounded-full"
                  style={{
                    background: "linear-gradient(to right, var(--color-accent), transparent)",
                    boxShadow: "0 0 10px rgba(0,255,170,0.5)",
                  }}
                />
              </span>
            </h2>
            <p className="mt-3 text-base" style={{ color: "var(--color-muted)" }}>
              A selection of projects that showcase my depth and range.
            </p>
          </div>

          {/* Desktop "View All" */}
          <Link href="/projects" className="hidden sm:block shrink-0">
            <motion.span
              className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
              style={{ color: "var(--color-accent)" }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.15 }}
            >
              View All Projects <ArrowRight size={16} />
            </motion.span>
          </Link>
        </motion.div>

        {/* Featured card — full width */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-6"
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} variant="featured" />
          ))}

          {/* Placeholder grid — 2 columns below featured */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
            <PlaceholderCard index={0} />
            <PlaceholderCard index={1} />
          </div>
        </motion.div>

        {/* Mobile "View All" */}
        <motion.div
          className="mt-10 flex justify-center sm:hidden"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Link href="/projects">
            <motion.span
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-btn)] text-sm font-semibold cursor-pointer"
              style={{
                color: "var(--color-accent)",
                border: "1px solid var(--color-accent)",
              }}
              whileHover={{
                background: "rgba(0,255,170,0.08)",
                boxShadow: "0 0 20px rgba(0,255,170,0.2)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              View All Projects <ArrowRight size={16} />
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
