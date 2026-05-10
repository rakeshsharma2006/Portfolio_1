"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, BarChart3, Users, Bell } from "lucide-react";
import { fadeUp, staggerFast } from "@/lib/variants";
import type { AdminPanel } from "@/data/projects";

interface AdminShowcaseProps {
  admin: AdminPanel;
}

const ADMIN_ICONS: Record<string, React.ElementType> = {
  User: Users,
  Analytics: BarChart3,
  Moderation: ShieldCheck,
  Notification: Bell,
};

export function AdminShowcase({ admin }: AdminShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (!admin.exists) return null;

  return (
    <div ref={ref} className="space-y-12">
      {/* Dashboard Preview */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 glass p-1"
      >
        <div className="w-full h-full rounded-xl overflow-hidden relative bg-[#07070F]">
          {/* Faked CSS/SVG Mockup */}
          <div className="absolute inset-0 p-6 flex flex-col gap-6">
            <div className="flex justify-between items-center h-10 border-b border-white/5 pb-4">
              <div className="w-32 h-4 bg-white/5 rounded-full" />
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)]/20" />
                <div className="w-8 h-8 rounded-full bg-white/5" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-24 bg-white/5 rounded-xl border border-white/5" />
              <div className="h-24 bg-white/5 rounded-xl border border-white/5" />
              <div className="h-24 bg-[var(--color-accent)]/10 rounded-xl border border-[var(--color-accent)]/20" />
            </div>
            <div className="flex-1 grid grid-cols-4 gap-4">
              <div className="col-span-3 bg-white/5 rounded-xl border border-white/5 flex flex-col p-4 gap-2">
                <div className="w-full h-4 bg-white/10 rounded-full" />
                <div className="w-3/4 h-4 bg-white/5 rounded-full" />
                <div className="w-1/2 h-4 bg-white/5 rounded-full" />
                <div className="mt-auto h-24 w-full flex items-end gap-2 px-4">
                    <div className="flex-1 bg-[var(--color-accent)]/40 h-10 rounded-t-sm" />
                    <div className="flex-1 bg-[var(--color-accent)]/60 h-20 rounded-t-sm" />
                    <div className="flex-1 bg-[var(--color-accent)] h-32 rounded-t-sm" />
                    <div className="flex-1 bg-[var(--color-accent)]/50 h-16 rounded-t-sm" />
                    <div className="flex-1 bg-[var(--color-accent)]/30 h-8 rounded-t-sm" />
                </div>
              </div>
              <div className="bg-white/5 rounded-xl border border-white/5" />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070F] via-transparent to-transparent opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="px-6 py-2 rounded-full glass border border-[var(--color-accent)]/30 text-[var(--color-accent)] font-mono text-xs uppercase tracking-widest">
               Admin Interface
             </span>
          </div>
        </div>
      </motion.div>

      {/* Feature chips */}
      <motion.div 
        className="flex flex-wrap gap-2 justify-center"
        variants={staggerFast}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {admin.features.map((feature, i) => (
          <motion.span
            key={i}
            variants={fadeUp}
            className="px-4 py-2 rounded-full glass border border-white/5 text-xs text-[var(--color-muted)] hover:border-[var(--color-accent)]/30 hover:text-[var(--color-accent)] transition-all cursor-default"
          >
            {feature}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
