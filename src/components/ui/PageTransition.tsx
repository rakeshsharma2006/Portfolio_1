"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { pageTransition } from "@/lib/variants";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [routeChanging, setRouteChanging] = useState(false);

  useEffect(() => {
    setRouteChanging(true);
    const timer = window.setTimeout(() => setRouteChanging(false), 450);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <AnimatePresence>
        {routeChanging ? (
          <motion.div
            className="fixed left-0 top-0 z-[10000] h-0.5 bg-[var(--color-accent)] shadow-[0_0_10px_rgba(0,255,170,0.6)]"
            initial={{ width: "0%", opacity: 1 }}
            animate={{ width: "100%", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div key={pathname} variants={pageTransition} initial="hidden" animate="visible" exit="exit">
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
