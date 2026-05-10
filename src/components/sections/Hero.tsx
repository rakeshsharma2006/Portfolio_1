"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/SocialIcons";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Button } from "@/components/ui/Button";
import { PROFILE } from "@/data/profile";
import { fadeUp, staggerContainer } from "@/lib/variants";

const SOCIALS = [
  { icon: Github, label: "GitHub", href: PROFILE.githubUrl },
  { icon: Linkedin, label: "LinkedIn", href: PROFILE.linkedinUrl },
  { icon: MessageCircle, label: "Telegram", href: PROFILE.telegramUrl },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(0,255,170,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="orb-1 absolute rounded-full pointer-events-none"
        style={{
          width: 400,
          height: 400,
          top: "15%",
          left: "5%",
          background:
            "radial-gradient(circle, rgba(0,255,170,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        className="orb-2 absolute rounded-full pointer-events-none"
        style={{
          width: 350,
          height: 350,
          top: "20%",
          right: "5%",
          background:
            "radial-gradient(circle, rgba(255,200,50,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        className="orb-3 absolute rounded-full pointer-events-none"
        style={{
          width: 280,
          height: 280,
          bottom: "15%",
          left: "30%",
          background:
            "radial-gradient(circle, rgba(139,139,204,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto gap-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Availability badge */}
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-[var(--color-border-accent)] text-sm font-medium text-[var(--color-text)]">
            <span className="pulse-dot w-2 h-2 rounded-full bg-[var(--color-accent)] inline-block" />
            Available for work
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none"
        >
          <span style={{ color: "var(--color-text)" }}>Hi, I&apos;m </span>
          <span
            style={{ color: "var(--color-accent)" }}
            className="glow-text-accent"
          >
            {PROFILE.name}
          </span>
          <span style={{ color: "var(--color-accent)" }}>.</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          variants={fadeUp}
          className="text-2xl sm:text-3xl md:text-4xl font-semibold h-12 flex items-center"
        >
          <AnimatedText />
        </motion.div>

        {/* Sub-text */}
        <motion.p
          variants={fadeUp}
          className="max-w-xl text-base sm:text-lg leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          Building modern mobile apps, startup MVPs and scalable digital
          experiences that users love.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 mt-2"
        >
          <Button variant="primary" href="/projects">
            View My Work <ArrowRight size={16} />
          </Button>
          <Button variant="ghost" href="/contact">
            Let&apos;s Talk <MessageCircle size={16} />
          </Button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-4 mt-4"
        >
          {SOCIALS.map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-3 rounded-xl glass border border-[var(--color-border)] transition-all duration-200"
              style={{ color: "var(--color-muted)" }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--color-accent)";
                el.style.borderColor = "var(--color-border-accent)";
                el.style.boxShadow = "0 0 16px rgba(0,255,170,0.2)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--color-muted)";
                el.style.borderColor = "var(--color-border)";
                el.style.boxShadow = "none";
              }}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono" style={{ color: "var(--color-muted)", opacity: 0.5 }}>
            scroll to explore
          </span>
          <motion.div
            className="w-px h-8 rounded-full"
            style={{ background: "var(--color-accent)", opacity: 0.4 }}
            animate={{ scaleY: [0.5, 1, 0.5], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
