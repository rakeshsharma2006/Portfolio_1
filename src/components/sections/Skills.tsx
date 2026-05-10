"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SkillCard } from "@/components/ui/SkillCard";
import { cn } from "@/lib/utils";
import { fadeUp, tabContent } from "@/lib/variants";

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCategory = SKILL_CATEGORIES[activeIndex] ?? SKILL_CATEGORIES[0];

  const activateTab = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = SKILL_CATEGORIES.length - 1;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      activateTab(activeIndex === lastIndex ? 0 : activeIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      activateTab(activeIndex === 0 ? lastIndex : activeIndex - 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      activateTab(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      activateTab(lastIndex);
    }
  };

  return (
    <section id="skills" ref={ref} className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10 text-center"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            Skill Matrix
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            What I Work <span className="glow-text-accent text-[var(--color-accent)]">With</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            Technologies and tools I use to build real products
          </p>
        </motion.div>

        <motion.div
          className="mb-8 overflow-x-auto pb-2"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div
            role="tablist"
            aria-label="Skill categories"
            onKeyDown={handleKeyDown}
            className="mx-auto flex w-max min-w-full justify-start gap-2 rounded-2xl border border-[var(--color-border)] bg-[rgba(13,13,26,0.48)] p-2 sm:min-w-0 sm:justify-center"
          >
            {SKILL_CATEGORIES.map((category, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={category.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`skills-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`skills-panel-${category.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]",
                    active
                      ? "bg-[var(--color-accent)] text-[#07070F] shadow-[0_0_20px_rgba(0,255,170,0.28)]"
                      : "text-[var(--color-muted)] hover:bg-white/[0.04] hover:text-[var(--color-text)]"
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            id={`skills-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`skills-tab-${activeCategory.id}`}
            variants={tabContent}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-[var(--color-text)]">
                {activeCategory.title}
              </h3>
              {activeCategory.id === "learning" ? (
                <span className="rounded-[var(--radius-pill)] border border-[rgba(255,200,50,0.25)] bg-[rgba(255,200,50,0.08)] px-3 py-1 text-xs font-mono text-[var(--color-gold)]">
                  learning
                </span>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {activeCategory.skills.map((skill, index) => (
                <SkillCard key={skill.id} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
