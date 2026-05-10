"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home", key: "G" },
  { href: "/projects", label: "Projects", key: "P" },
  { href: "/about", label: "About", key: "A" },
  { href: "/contact", label: "Contact", key: "C" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const link = NAV_LINKS.find((l) => l.key === e.key.toUpperCase());
      if (link) window.location.href = link.href;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "backdrop-blur-xl border-b border-[var(--color-border)] bg-[rgba(7,7,15,0.85)]"
            : "bg-transparent"
        )}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav aria-label="Main navigation" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-tight select-none">
            <span style={{ color: "var(--color-text)" }}>{PROFILE.shortName}</span>
            <span style={{ color: "var(--color-accent)" }} className="glow-text-accent">.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 group",
                      active
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-3 right-3 h-px rounded-full"
                        style={{ background: "var(--color-accent)", boxShadow: "0 0 8px rgba(0,255,170,0.6)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    {/* Keyboard hint */}
                    <span className="absolute -top-1 -right-0.5 text-[9px] font-mono opacity-0 group-hover:opacity-40 transition-opacity text-[var(--color-accent)]">
                      {link.key}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <a
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-[var(--radius-btn)] border border-[var(--color-accent)] text-[var(--color-accent)] transition-all duration-200 hover:bg-[var(--color-accent-dim)] hover:shadow-[0_0_16px_rgba(0,255,170,0.2)]"
          >
            Hire Me
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-x-0 top-16 z-40 glass border-b border-[var(--color-border)] md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ul className="flex flex-col p-4 gap-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                        active
                          ? "text-[var(--color-accent)] bg-[var(--color-accent-dim)]"
                          : "text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-[rgba(255,255,255,0.04)]"
                      )}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] font-mono opacity-40 text-[var(--color-accent)]">
                        [{link.key}]
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-[var(--color-border)]">
                <a
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center px-4 py-3 rounded-xl text-sm font-semibold bg-[var(--color-accent)] text-[#07070F] hover:brightness-110 transition-all"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
