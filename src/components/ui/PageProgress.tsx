"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function PageProgress() {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setShow(scrollable > window.innerHeight * 0.4);
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!show) return null;

  return (
    <motion.div
      className="fixed left-0 top-0 z-[9999] h-0.5 origin-left bg-[var(--color-accent)] shadow-[0_0_10px_rgba(0,255,170,0.6)]"
      style={{ scaleX: progress, width: "100%" }}
      aria-hidden="true"
    />
  );
}
