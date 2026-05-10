"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  Copy, 
  Check
} from "lucide-react";
import { 
  fadeUp, 
  staggerContainer, 
  fadeDown, 
  fadeIn
} from "@/lib/variants";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ActionButton } from "@/components/ui/ActionButton";
import { TechStack } from "@/components/sections/TechStack";
import { FeatureList } from "@/components/sections/FeatureList";
import { ScreenshotGallery } from "@/components/sections/ScreenshotGallery";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { ChallengeCard } from "@/components/sections/ChallengeCard";
import { AdminShowcase } from "@/components/sections/AdminShowcase";

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (!project) notFound();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentIndex = PROJECTS.findIndex(p => p.slug === slug);
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="min-h-screen pb-20"
    >
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[var(--color-accent)] z-[100] origin-left shadow-[0_0_10px_rgba(0,255,170,0.5)]"
        style={{ scaleX }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 to-transparent" />
            <div className="absolute inset-0 dot-grid opacity-30" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <motion.div variants={fadeDown} className="flex items-center gap-2 text-xs font-mono mb-8 text-[var(--color-muted)]">
             <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">HOME</Link>
             <span>/</span>
             <Link href="/projects" className="hover:text-[var(--color-accent)] transition-colors">PROJECTS</Link>
             <span>/</span>
             <span className="text-[var(--color-text)] uppercase">{project.title}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <CategoryBadge category={project.category} />
                <StatusBadge status={project.status} />
              </motion.div>

              <div className="space-y-4">
                <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold text-[var(--color-text)] leading-tight">
                  {project.title}
                </motion.h1>
                <motion.p variants={fadeUp} className="text-xl text-[var(--color-accent)] font-medium">
                  {project.subtitle}
                </motion.p>
              </div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-mono text-[var(--color-muted)] border-y border-white/5 py-6">
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest opacity-50">Role</span>
                  <span className="text-[var(--color-text)]">{project.role}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest opacity-50">Duration</span>
                  <span className="text-[var(--color-text)]">{project.duration}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest opacity-50">Year</span>
                  <span className="text-[var(--color-text)]">{project.year}</span>
                </div>
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-widest opacity-50">Client</span>
                  <span className="text-[var(--color-text)]">{project.client}</span>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                {project.links.apk && <ActionButton variant="apk" href={project.links.apk} />}
                {project.links.live && <ActionButton variant="demo" href={project.links.live} />}
                {project.links.github && <ActionButton variant="github" href={project.links.github} />}
                <button 
                  onClick={handleCopyLink}
                  className="p-3 rounded-[var(--radius-btn)] glass border border-white/5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-all"
                >
                  {copied ? <Check size={18} className="text-[var(--color-accent)]" /> : <Copy size={18} />}
                </button>
              </motion.div>
            </div>

            <motion.div variants={fadeIn} className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
              <Image 
                src={project.coverImage} 
                alt={project.title} 
                fill 
                className="object-cover" 
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070F]/50 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold text-[var(--color-text)]">Overview</h2>
            <p className="text-lg text-[var(--color-muted)] leading-relaxed whitespace-pre-line">
              {project.longDescription}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 h-fit">
             {project.stats.map((stat, idx) => (
               <div key={idx} className="p-6 rounded-2xl glass border border-white/5 space-y-2">
                  <span className="block text-2xl font-bold text-[var(--color-accent)] glow-text-accent font-mono">{stat.value}</span>
                  <span className="block text-xs uppercase tracking-widest text-[var(--color-muted)] font-bold">{stat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 3. TECH STACK SECTION */}
      <section className="py-20 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
           <TechStack technologies={project.technologies} title="Technologies Used" />
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section className="py-24 px-6 max-w-6xl mx-auto space-y-12">
        <h2 className="text-3xl font-bold text-[var(--color-text)] text-center">Key Features</h2>
        <FeatureList features={project.features} />
      </section>

      {/* 5. SCREENSHOT GALLERY */}
      <section className="py-24 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto space-y-12">
           <h2 className="text-3xl font-bold text-[var(--color-text)]">App Screenshots</h2>
           <ScreenshotGallery screenshots={project.screenshots} />
        </div>
      </section>

      {/* 6. VIDEO SHOWCASE SECTION */}
      <section className="py-24 px-6 max-w-6xl mx-auto space-y-12">
        <h2 className="text-3xl font-bold text-[var(--color-text)]">See It In Action</h2>
        <VideoShowcase videos={project.videos} />
      </section>

      {/* 7. CHALLENGES SOLVED SECTION */}
      <section className="py-24 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto space-y-12">
           <div className="space-y-2">
             <h2 className="text-3xl font-bold text-[var(--color-text)]">Technical Challenges Solved</h2>
             <p className="text-[var(--color-muted)]">Problems I tackled and how I solved them</p>
           </div>
           <div className="grid grid-cols-1 gap-6">
              {project.challenges.map((challenge, idx) => (
                <ChallengeCard key={idx} challenge={challenge} index={idx} />
              ))}
           </div>
        </div>
      </section>

      {/* 8. ADMIN PANEL SHOWCASE */}
      {project.adminPanel.exists && (
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-12">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold text-[var(--color-text)]">Admin Dashboard</h2>
            <p className="text-[var(--color-muted)]">{project.adminPanel.description}</p>
          </div>
          <AdminShowcase admin={project.adminPanel} />
        </section>
      )}

      {/* 10. CTA SECTION */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
         <div className="relative p-12 rounded-3xl overflow-hidden glass border border-[var(--color-accent)]/20 text-center space-y-8">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 via-transparent to-transparent pointer-events-none" />
            <h2 className="text-4xl font-bold text-[var(--color-text)] relative z-10">
              Have a similar project idea?
            </h2>
            <p className="text-lg text-[var(--color-muted)] relative z-10">
              Let&apos;s build something amazing together.
            </p>
            <div className="relative z-10 flex justify-center">
              <ActionButton variant="apk" href="/contact" label="Start a Conversation" />
            </div>
         </div>
      </section>

      {/* 11. NEXT / PREV PROJECT NAV */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex justify-between items-center gap-8">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="group flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center group-hover:border-[var(--color-accent)]/30 transition-all">
                <ChevronLeft size={20} />
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[var(--color-muted)]">Previous</span>
                <span className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">{prevProject.title}</span>
              </div>
            </Link>
          ) : <div />}

          {nextProject ? (
            <Link href={`/projects/${nextProject.slug}`} className="group flex items-center gap-4 text-right">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-[var(--color-muted)]">Next</span>
                <span className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">{nextProject.title}</span>
              </div>
              <div className="w-10 h-10 rounded-full glass border border-white/5 flex items-center justify-center group-hover:border-[var(--color-accent)]/30 transition-all">
                <ChevronRight size={20} />
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* Back to Top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 p-4 rounded-full glass border border-white/10 z-[50] shadow-2xl hover:border-[var(--color-accent)]/40 transition-all"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
      >
        <ArrowUpRight size={20} className="text-[var(--color-accent)]" />
      </motion.button>
    </motion.div>
  );
}
