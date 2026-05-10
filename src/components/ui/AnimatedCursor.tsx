"use client";

import { useEffect, useRef, useState } from "react";

const CURSOR_SIZE = 300;
const LERP_FACTOR = 0.14;

export function AnimatedCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    setEnabled(media.matches);

    const onMediaChange = (event: MediaQueryListEvent) => setEnabled(event.matches);
    media.addEventListener("change", onMediaChange);
    return () => media.removeEventListener("change", onMediaChange);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMouseMove = (event: MouseEvent) => {
      target.current = { x: event.clientX, y: event.clientY };
      const interactive = event.target instanceof Element
        ? Boolean(event.target.closest("a,button,input,textarea,select,[role='button']"))
        : false;
      if (ref.current) {
        ref.current.style.opacity = interactive ? "0.11" : "0.065";
        ref.current.style.transform = `translate3d(${current.current.x - CURSOR_SIZE / 2}px, ${
          current.current.y - CURSOR_SIZE / 2
        }px, 0) scale(${interactive ? 1.25 : 1})`;
      }
    };

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * LERP_FACTOR;
      current.current.y += (target.current.y - current.current.y) * LERP_FACTOR;

      if (ref.current) {
        ref.current.style.left = "0px";
        ref.current.style.top = "0px";
        ref.current.style.transform = `translate3d(${current.current.x - CURSOR_SIZE / 2}px, ${
          current.current.y - CURSOR_SIZE / 2
        }px, 0)`;
      }

      frame.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    frame.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (frame.current !== null) {
        window.cancelAnimationFrame(frame.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-[9998] rounded-full bg-[radial-gradient(circle,rgba(0,255,170,0.75)_0%,transparent_70%)] blur-2xl will-change-transform"
      style={{
        width: CURSOR_SIZE,
        height: CURSOR_SIZE,
        opacity: 0.065,
      }}
      aria-hidden="true"
    />
  );
}
