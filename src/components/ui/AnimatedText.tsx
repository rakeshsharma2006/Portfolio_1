"use client";

import { useEffect, useRef, useState } from "react";

const PHRASES = [
  "Flutter Developer",
  "Full Stack Engineer",
  "Mobile App Architect",
  "Startup MVP Builder",
];

export function AnimatedText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = PHRASES[phraseIndex];

    if (!isDeleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
      return;
    }

    if (isDeleting && displayed === "") {
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, 0);
      return;
    }

    const speed = isDeleting ? 40 : 70;
    timeoutRef.current = setTimeout(() => {
      setDisplayed((prev) =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, isDeleting, phraseIndex]);

  return (
    <span className="inline-flex items-center gap-0.5">
      <span
        className="font-mono"
        style={{ color: "var(--color-accent)" }}
      >
        {displayed}
      </span>
      <span
        className="blink inline-block w-0.5 h-6 ml-0.5 rounded-sm"
        style={{ background: "var(--color-accent)" }}
      />
    </span>
  );
}
