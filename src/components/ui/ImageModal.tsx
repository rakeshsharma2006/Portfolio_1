"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { modalVariants, overlayVariants } from "@/lib/variants";
import type { Screenshot } from "@/data/projects";

interface ImageModalProps {
  images: Screenshot[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ImageModal({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: ImageModalProps) {
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < images.length - 1;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && canPrev) onNavigate(activeIndex - 1);
      if (e.key === "ArrowRight" && canNext) onNavigate(activeIndex + 1);
    },
    [onClose, canPrev, canNext, activeIndex, onNavigate]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const current = images[activeIndex];

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-[9000] flex items-center justify-center p-4"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        style={{ background: "rgba(7,7,15,0.92)", backdropFilter: "blur(16px)" }}
        onClick={onClose}
      >
        {/* Modal */}
        <motion.div
          className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            aria-label="Close image preview"
            onClick={onClose}
            className="absolute -top-12 right-0 p-2 rounded-full transition-colors z-10"
            style={{ color: "var(--color-muted)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color =
                "var(--color-text)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color =
                "var(--color-muted)")
            }
          >
            <X size={24} />
          </button>

          {/* Image container */}
          <div
            className="relative w-full rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(0,255,170,0.15)",
              boxShadow: "0 0 60px rgba(0,255,170,0.08)",
              aspectRatio: current.type === "mobile" ? "9/19" : "16/9",
              maxHeight: "75vh",
            }}
          >
            <Image
              src={current.url}
              alt={current.alt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 80vw"
            />
          </div>

          {/* Caption */}
          <p
            className="mt-3 text-sm font-mono text-center"
            style={{ color: "var(--color-muted)" }}
          >
            {current.alt}{" "}
            <span style={{ color: "var(--color-accent)" }}>
              {activeIndex + 1}/{images.length}
            </span>
          </p>

          {/* Nav arrows */}
          {canPrev && (
            <button
              aria-label="Previous image"
              onClick={() => onNavigate(activeIndex - 1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 p-3 rounded-full glass transition-all duration-200"
              style={{ border: "1px solid var(--color-border)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(0,255,170,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--color-border)")
              }
            >
              <ChevronLeft size={20} style={{ color: "var(--color-text)" }} />
            </button>
          )}
          {canNext && (
            <button
              aria-label="Next image"
              onClick={() => onNavigate(activeIndex + 1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 p-3 rounded-full glass transition-all duration-200"
              style={{ border: "1px solid var(--color-border)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(0,255,170,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--color-border)")
              }
            >
              <ChevronRight size={20} style={{ color: "var(--color-text)" }} />
            </button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
