"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import { fadeUp } from "@/lib/variants";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TechBadge } from "./TechBadge";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "grid" | "list";
  index?: number;
}

/* ── Placeholder card for "Coming Soon" ───────────────── */
export function PlaceholderCard({ index = 0 }: { index?: number }) {
  return (
    <motion.div
      variants={fadeUp}
      className="relative rounded-[var(--radius-card)] overflow-hidden flex flex-col items-center justify-center gap-4 py-16 px-8"
      style={{
        background: "rgba(13,13,26,0.6)",
        border: "1px dashed rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        minHeight: 280,
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center"
        style={{ background: "rgba(255,200,50,0.08)", border: "1px solid rgba(255,200,50,0.2)" }}
      >
        <Lock size={24} style={{ color: "rgba(255,200,50,0.7)" }} />
      </div>
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold"
        style={{
          color: "rgba(255,200,50,0.85)",
          background: "rgba(255,200,50,0.1)",
          border: "1px solid rgba(255,200,50,0.25)",
        }}
      >
        Coming Soon
      </span>
      <p className="text-sm text-center font-mono" style={{ color: "var(--color-muted)" }}>
        Next Project {String(index + 2).padStart(2, "0")} Loading…
      </p>
    </motion.div>
  );
}

/* ── Main card ──────────────────────────────────────────── */
export function ProjectCard({
  project,
  variant = "grid",
  index = 0,
}: ProjectCardProps) {
  const maxTech = 4;
  const visibleTech = project.technologies.slice(0, maxTech);
  const extra = project.technologies.length - maxTech;

  const delay = index * 0.08;

  if (variant === "featured") {
    return (
      <motion.div
        variants={fadeUp}
        custom={delay}
        className="group relative rounded-[var(--radius-card)] overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-all duration-300"
        style={{
          background: "rgba(13,13,26,0.7)",
          border: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
        }}
        whileHover={{
          boxShadow: "0 0 50px rgba(0,255,170,0.12), 0 0 0 1px rgba(0,255,170,0.15)",
          y: -2,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Image side */}
        <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[340px]">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, transparent 60%, rgba(13,13,26,0.9) 100%)",
            }}
          />
          {/* Badges on image */}
          <div className="absolute top-4 left-4 flex gap-2">
            <CategoryBadge category={project.category} />
          </div>
          <div className="absolute top-4 right-4">
            <StatusBadge status={project.status} />
          </div>
        </div>

        {/* Content side */}
        <div className="flex flex-col justify-center gap-5 p-8">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: "var(--color-muted)" }}>
              {project.year} · {project.duration}
            </p>
            <h3 className="text-3xl font-bold" style={{ color: "var(--color-text)" }}>
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium" style={{ color: "var(--color-accent)" }}>
              {project.subtitle}
            </p>
          </div>
          <p
            className="text-sm leading-relaxed line-clamp-2"
            style={{ color: "var(--color-muted)" }}
          >
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2">
            {visibleTech.map((t) => (
              <TechBadge key={t} name={t} size="sm" />
            ))}
            {extra > 0 && (
              <span
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono"
                style={{
                  color: "var(--color-muted)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--color-border)",
                }}
              >
                +{extra} more
              </span>
            )}
          </div>

          {/* Action row */}
          <div className="flex items-center gap-3 mt-1">
            <Link href={`/projects/${project.slug}`}>
              <motion.span
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-btn)] text-sm font-bold cursor-pointer"
                style={{ background: "var(--color-accent)", color: "#07070F" }}
                whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(0,255,170,0.5)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
              >
                View Case Study <ArrowRight size={15} />
              </motion.span>
            </Link>
            {project.links.github && (
              <motion.a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-[var(--radius-btn)] transition-colors duration-200"
                style={{
                  color: "var(--color-muted)",
                  border: "1px solid var(--color-border)",
                }}
                whileHover={{
                  scale: 1.05,
                  color: "var(--color-text)",
                  borderColor: "rgba(0,255,170,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  /* ── Grid / List variant ─── */
  return (
    <motion.div
      variants={fadeUp}
      className="group relative rounded-[var(--radius-card)] overflow-hidden flex flex-col transition-all duration-300"
      style={{
        background: "rgba(13,13,26,0.7)",
        border: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
      }}
      whileHover={{
        boxShadow: "0 0 40px rgba(0,255,170,0.1), 0 0 0 1px rgba(0,255,170,0.14)",
        y: -4,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: "rgba(7,7,15,0.55)" }}
        />
        <div className="absolute top-3 left-3">
          <CategoryBadge category={project.category} />
        </div>
        <div className="absolute top-3 right-3">
          <StatusBadge status={project.status} />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 gap-3 p-5">
        <div>
          <p className="text-xs font-mono mb-1" style={{ color: "var(--color-muted)" }}>
            {project.year}
          </p>
          <h3 className="text-lg font-bold" style={{ color: "var(--color-text)" }}>
            {project.title}
          </h3>
          <p className="text-xs font-medium mt-0.5" style={{ color: "var(--color-accent)" }}>
            {project.subtitle}
          </p>
        </div>

        <p
          className="text-sm leading-relaxed line-clamp-2 flex-1"
          style={{ color: "var(--color-muted)" }}
        >
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((t) => (
            <TechBadge key={t} name={t} size="sm" />
          ))}
          {extra > 0 && (
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono"
              style={{
                color: "var(--color-muted)",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--color-border)",
              }}
            >
              +{extra}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid var(--color-border)" }}>
          <Link href={`/projects/${project.slug}`}>
            <motion.span
              className="inline-flex items-center gap-1.5 text-sm font-semibold cursor-pointer"
              style={{ color: "var(--color-accent)" }}
              whileHover={{ x: 3 }}
              transition={{ duration: 0.15 }}
            >
              View Details <ArrowRight size={14} />
            </motion.span>
          </Link>
          {project.links.github && (
            <motion.a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ color: "var(--color-muted)" }}
            >
              <Github size={18} />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
