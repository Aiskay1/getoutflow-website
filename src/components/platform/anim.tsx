"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/* Tiny timeline kit for the Platform mocks: a looping clock that only runs on screen,
   a typing helper and a fake cursor that glides to any [data-cursor] element and clicks. */

/** Time in ms inside a `loop`-long cycle. Starts at 0 each time the box scrolls into view,
 *  stops off screen. Before that (and with reduced motion) it holds at `still`. */
export function useClock<T extends HTMLElement = HTMLDivElement>(loop: number, still: number) {
  const ref = useRef<T>(null);
  const [t, setT] = useState(still);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(id);
        if (!e.isIntersecting) return;
        const start = performance.now();
        setT(0);
        id = window.setInterval(() => setT((performance.now() - start) % loop), 40);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [loop]);
  return [ref, t] as const;
}

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
export const within = (t: number, a: number, b: number) => t >= a && t < b;

/** The part of `text` typed by time t, starting at `start`, `cps` characters a second. */
export function typed(text: string, t: number, start: number, cps = 30) {
  return text.slice(0, Math.max(0, Math.floor(((t - start) * cps) / 1000)));
}

export function Caret({ on = true }: { on?: boolean }) {
  return <span className={`inline-block h-[1.1em] w-px translate-y-[0.15em] bg-fg-brand ${on ? "animate-pulse" : "opacity-0"}`} />;
}

/** Fake pointer. `target` is a data-cursor key inside `box`; null hides it where it is. */
export function Cursor({ box, target, press }: { box: RefObject<HTMLElement | null>; target: string | null; press?: boolean }) {
  const self = useRef<HTMLDivElement>(null);
  const placed = useRef(false);
  // Measure the target and move the pointer straight on the DOM (layout read, no re-render).
  useLayoutEffect(() => {
    const c = box.current;
    const me = self.current;
    if (!c || !me) return;
    const el = target ? c.querySelector<HTMLElement>(`[data-cursor="${target}"]`) : null;
    if (!el) {
      me.style.opacity = "0";
      return;
    }
    const a = c.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const x = b.left - a.left + Math.min(b.width * 0.55, 90);
    const y = b.top - a.top + b.height * 0.55;
    if (!placed.current) {
      // First appearance: start a little below-right of the target, then glide in.
      me.style.transition = "none";
      me.style.transform = `translate(${x + 60}px, ${y + 50}px)`;
      void me.offsetWidth;
      placed.current = true;
    }
    me.style.transition = "transform 700ms cubic-bezier(0.65, 0, 0.35, 1), opacity 250ms ease";
    me.style.transform = `translate(${x}px, ${y}px)`;
    me.style.opacity = "1";
  }, [box, target]);
  return (
    <div ref={self} aria-hidden className="pointer-events-none absolute top-0 left-0 z-20 opacity-0">
      <svg
        width="18"
        height="20"
        viewBox="0 0 18 20"
        style={{ transform: `scale(${press ? 0.8 : 1})`, transformOrigin: "2px 2px", transition: "transform 120ms ease" }}
      >
        <path d="M2 1.5 15.5 11l-6 1.2-3.3 5.6L2 1.5Z" fill="#fff" stroke="#030303" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      {press && <span className="absolute top-0 left-0 size-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-fg-brand/40" />}
    </div>
  );
}
