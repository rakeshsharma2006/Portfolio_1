"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { staggerContainer, fadeUp, popIn } from "@/lib/variants";
import { ImageModal } from "@/components/ui/ImageModal";
import type { Screenshot } from "@/data/projects";

interface ScreenshotGalleryProps {
  screenshots: Screenshot[];
}

type TabKey = "mobile" | "desktop" | "admin";

const TABS: { key: TabKey; label: string }[] = [
  { key: "mobile", label: "Mobile" },
  { key: "desktop", label: "Desktop" },
  { key: "admin", label: "Admin" },
];

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("mobile");
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = screenshots.filter((s) => s.type === activeTab);

  return (
    <div ref={ref}>
      {/* Tab switcher */}
      <motion.div
        className="flex gap-1 p-1 rounded-full w-fit mb-8"
        style={{ background: "rgba(13,13,26,0.8)", border: "1px solid var(--color-border)" }}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = screenshots.filter((s) => s.type === tab.key).length;
          return (
            <motion.button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="relative px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer"
              style={{
                color: isActive ? "#07070F" : "var(--color-muted)",
                background: isActive ? "var(--color-accent)" : "transparent",
                boxShadow: isActive ? "0 0 14px rgba(0,255,170,0.3)" : "none",
              }}
              whileTap={{ scale: 0.97 }}
            >
              {tab.label}
              {count > 0 && (
                <span
                  className="ml-1.5 text-xs opacity-70"
                  style={{ color: isActive ? "#07070F" : "var(--color-muted)" }}
                >
                  ({count})
                </span>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          No screenshots available for this view.
        </p>
      ) : (
        <motion.div
          className={
            activeTab === "mobile"
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              : "grid grid-cols-1 sm:grid-cols-2 gap-4"
          }
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {filtered.map((shot, i) => (
            <motion.div
              key={shot.id}
              variants={popIn}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              style={{ border: "1px solid var(--color-border)" }}
              onClick={() => setModalIndex(i)}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 24px rgba(0,255,170,0.1)",
                borderColor: "rgba(0,255,170,0.2)",
              }}
              transition={{ duration: 0.25 }}
            >
              <div
                style={{
                  aspectRatio:
                    activeTab === "mobile"
                      ? "9 / 19"
                      : "16 / 9",
                }}
                className="relative"
              >
                <Image
                  src={shot.url}
                  alt={shot.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkqAcAAIUAgUW5yykAAAAASUVORK5CYII="
                />
              </div>
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
                style={{ background: "rgba(7,7,15,0.6)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(0,255,170,0.15)",
                    border: "1px solid rgba(0,255,170,0.4)",
                  }}
                >
                  <ZoomIn size={18} style={{ color: "var(--color-accent)" }} />
                </div>
              </div>
              <p
                className="absolute bottom-0 left-0 right-0 px-3 py-2 text-xs font-mono truncate opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{
                  color: "var(--color-text)",
                  background: "linear-gradient(to top, rgba(7,7,15,0.9), transparent)",
                }}
              >
                {shot.alt}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Lightbox */}
      {modalIndex !== null && (
        <ImageModal
          images={filtered}
          activeIndex={modalIndex}
          onClose={() => setModalIndex(null)}
          onNavigate={setModalIndex}
        />
      )}
    </div>
  );
}
