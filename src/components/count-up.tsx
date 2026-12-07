"use client";

import { useEffect, useRef, useState } from "react";

/* Counts every number in `value` up from 0 each time it scrolls into view ("2–3 min" → 0–0 … 2–3 min).
   The final text is kept underneath (invisible) so the width never jumps. Reduced motion shows the end value. */
export function CountUp({ value, delay = 0, duration = 1400 }: { value: string; delay?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let timer = 0;
    let played = false;
    setProgress(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        // Fully off screen: reset so the next visit counts again.
        if (!entry.isIntersecting) {
          cancelAnimationFrame(raf);
          clearTimeout(timer);
          played = false;
          setProgress(0);
          return;
        }
        if (played || entry.intersectionRatio < 0.6) return;
        played = true;
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            setProgress(1 - Math.pow(1 - t, 3));
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [delay, duration]);

  const shown = value.replace(/\d+/g, (n) => String(Math.round(Number(n) * progress)));

  return (
    <span ref={ref} className="relative inline-block">
      <span className="invisible">{value}</span>
      <span aria-hidden className="absolute inset-0">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
