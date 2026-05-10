"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { fadeUp } from "@/lib/variants";

interface TerminalLine {
  prompt: "$" | ">";
  text: string;
}

interface TerminalCardProps {
  className?: string;
}

const TERMINAL_LINES: TerminalLine[] = [
  { prompt: "$", text: "whoami" },
  { prompt: ">", text: PROFILE.displayName.toLowerCase() },
  { prompt: "$", text: "cat skills.txt" },
  { prompt: ">", text: "Flutter, Firebase, JWT, REST APIs" },
  { prompt: "$", text: "git status" },
  { prompt: ">", text: "Currently building something cool..." },
];

export function TerminalCard({ className }: TerminalCardProps) {
  const lines = useMemo(() => TERMINAL_LINES, []);
  const [completedLines, setCompletedLines] = useState<TerminalLine[]>([]);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [activeText, setActiveText] = useState("");

  useEffect(() => {
    if (activeLineIndex >= lines.length) return;

    const line = lines[activeLineIndex];
    const charIndex = activeText.length;
    const delay = line.prompt === "$" ? 42 : 24;

    if (charIndex < line.text.length) {
      const timer = window.setTimeout(() => {
        setActiveText(line.text.slice(0, charIndex + 1));
      }, delay + (charIndex % 5) * 8);

      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setCompletedLines((current) => [...current, line]);
      setActiveText("");
      setActiveLineIndex((current) => current + 1);
    }, line.prompt === "$" ? 230 : 320);

    return () => window.clearTimeout(timer);
  }, [activeLineIndex, activeText, lines]);

  const activeLine = activeLineIndex < lines.length ? lines[activeLineIndex] : null;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      <div className="glass overflow-hidden rounded-[var(--radius-card)] border-[rgba(0,255,170,0.16)] shadow-[0_0_44px_rgba(0,255,170,0.08)]">
        <div className="flex items-center gap-2 border-b border-[var(--color-border)] bg-white/[0.02] px-5 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-[var(--color-gold)]/70" />
          <span className="h-3 w-3 rounded-full bg-[var(--color-accent)]/70" />
          <span className="ml-3 text-xs font-mono text-[var(--color-muted)]">
            {PROFILE.shortName.toLowerCase()}@portfolio
          </span>
        </div>

        <div className="min-h-[284px] p-5 font-mono text-sm leading-7">
          {completedLines.map((line, index) => (
            <p key={`${line.prompt}-${line.text}-${index}`}>
              <span
                className={
                  line.prompt === "$"
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-lavender)]"
                }
              >
                {line.prompt}
              </span>{" "}
              <span
                className={
                  line.prompt === "$"
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-muted)]"
                }
              >
                {line.text}
              </span>
            </p>
          ))}

          {activeLine ? (
            <p>
              <span
                className={
                  activeLine.prompt === "$"
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-lavender)]"
                }
              >
                {activeLine.prompt}
              </span>{" "}
              <span
                className={
                  activeLine.prompt === "$"
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-muted)]"
                }
              >
                {activeText}
              </span>
              <span className="blink ml-1 inline-block h-4 w-2 bg-[var(--color-accent)] align-middle" />
            </p>
          ) : (
            <p>
              <span className="text-[var(--color-accent)]">$</span>{" "}
              <span className="blink inline-block h-4 w-2 bg-[var(--color-accent)] align-middle" />
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
