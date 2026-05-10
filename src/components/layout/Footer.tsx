"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/SocialIcons";
import { PROFILE } from "@/data/profile";

const SOCIALS = [
  { icon: Github, label: "GitHub", href: PROFILE.githubUrl },
  { icon: Linkedin, label: "LinkedIn", href: PROFILE.linkedinUrl },
  { icon: MessageCircle, label: "Telegram", href: PROFILE.telegramUrl },
];

export function Footer() {
  return (
    <footer className="relative mt-16">
      <div className="section-divider" />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-xl font-bold tracking-tight">
            <span style={{ color: "var(--color-text)" }}>{PROFILE.name}</span>
            <span style={{ color: "var(--color-accent)" }} className="glow-text-accent">.</span>
          </span>

          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-sm" style={{ color: "var(--color-muted)" }}>
              © 2026 {PROFILE.displayName}. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: "var(--color-muted)", opacity: 0.5 }}>
              Built with Next.js · Deployed on Vercel
            </p>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg transition-all duration-200"
                style={{ color: "var(--color-muted)" }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
                  (e.currentTarget as HTMLElement).style.filter =
                    "drop-shadow(0 0 8px rgba(0,255,170,0.5))";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--color-muted)";
                  (e.currentTarget as HTMLElement).style.filter = "none";
                }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
