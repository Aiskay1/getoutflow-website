"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/* Renders its children at a fixed design size and scales them down to the available width,
   like a screenshot. Keeps small mocks (and the lines drawn over them) exactly as designed
   on narrow screens instead of reflowing. Never scales up. */
export function FitBox({ width, height, className = "", children }: { width: number; height: number; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = box.current;
    const content = inner.current;
    if (!el || !content) return;
    const fit = () => {
      const s = Math.min(1, el.clientWidth / width);
      content.style.transform = `scale(${s})`;
      el.style.height = `${height * s}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`} style={{ height }}>
      <div ref={inner} className="absolute top-0 left-0" style={{ width, height, transformOrigin: "0 0" }}>
        {children}
      </div>
    </div>
  );
}
