"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerFast } from "@/lib/variants";
import type { VideoDemo } from "@/data/projects";

interface VideoShowcaseProps {
  videos: VideoDemo[];
}

export function VideoShowcase({ videos }: VideoShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (!videos || videos.length === 0) return null;

  return (
    <div ref={ref} className="space-y-12">
      <motion.div
        variants={staggerFast}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {videos.map((video) => (
          <motion.div
            key={video.id}
            variants={fadeUp}
            className="group relative space-y-4"
          >
            <div 
              className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 group-hover:border-[var(--color-accent)]/30 group-hover:shadow-[0_0_30px_rgba(0,255,170,0.1)]"
              style={{ background: "var(--color-surface)" }}
            >
              <video
                className="h-full w-full object-contain"
                controls
                playsInline
                preload="metadata"
                poster={video.thumbnail}
                aria-label={`${video.title} video player`}
              >
                <source src={video.url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-[var(--color-text)]">
                {video.title}
              </h4>
              {video.description && (
                <p className="text-sm text-[var(--color-muted)] line-clamp-2">
                  {video.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
