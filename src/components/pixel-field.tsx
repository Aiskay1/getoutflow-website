"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

/* Moving dithered pixel field — port of Coda's lightField() (coda-website/v2/hero.js) in GetOutflow's warm greys.
   Figma shows one frozen frame of it ("Pixel field" 24:654). Pixels lean to the left/right edges, fade downward,
   and keep clear of the elements passed in `avoid`. Draws once when the user prefers reduced motion. */

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type Props = {
  avoid?: RefObject<HTMLElement | null>[];
  edge?: number; // 0–1: how far from the centre pixels start
  gain?: number;
  top?: number; // fraction of the height over which the field fades out
  className?: string;
};

export function PixelField({ avoid = [], edge = 0.5, gain = 0.8, top = 1, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 1,
      h = 1,
      cell = 7,
      t = 12,
      last = 0,
      raf = 0,
      visible = true;
    let holes: number[][] = [];

    const size = () => {
      cell = innerWidth <= 760 ? 4 : 7;
      const r = c.getBoundingClientRect();
      w = Math.max(1, Math.ceil(r.width / cell));
      h = Math.max(1, Math.ceil(r.height / cell));
      c.width = w;
      c.height = h;
      const pad = 16;
      holes = avoid
        .map((a) => a.current)
        .filter((e): e is HTMLElement => !!e)
        .map((e) => {
          const b = e.getBoundingClientRect();
          return [(b.left - r.left - pad) / cell, (b.top - r.top - pad) / cell, (b.right - r.left + pad) / cell, (b.bottom - r.top + pad) / cell];
        });
      if (reduced) draw(0, true);
    };

    const n = (x: number, y: number, t: number) =>
      (Math.sin(x * 0.13 + t * 0.6) +
        Math.sin(y * 0.17 - t * 0.4) +
        Math.sin((x + y) * 0.07 + t * 0.25) +
        Math.sin(x * 0.031 - y * 0.043 + t * 0.2) * 1.5) /
        4.5 +
      0.5;

    function draw(now: number, once = false) {
      if (!once) {
        raf = requestAnimationFrame(draw);
        if (now - last < 110 || !visible) return;
        last = now;
        t += 0.045;
      }
      ctx!.clearRect(0, 0, w, h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const vy = Math.max(0, 1 - y / h / top);
          const m = (Math.max(0, Math.abs(x / w - 0.5) * 2 - edge) / (1 - edge)) * gain * vy;
          if (m <= 0) continue;
          let hole = false;
          for (const q of holes)
            if (x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3]) {
              hole = true;
              break;
            }
          if (hole) continue;
          const v = n(x, y, t) * m;
          const th = (BAYER[y & 3][x & 3] + 0.5) / 16;
          if (v > th) {
            const hi = v - th > 0.4;
            ctx!.fillStyle = hi && (x * 31 + y * 17) % 29 === 0 ? "#FF5A36" : hi ? "#3A3532" : "#221F1E";
            ctx!.fillRect(x, y, 1, 1);
          }
        }
    }

    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    if (!reduced) raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [avoid, edge, gain, top]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none [image-rendering:pixelated] ${className}`} />;
}

/* A section heading with the pixel field behind it (as in The problem). The field sits at the top
   of the nearest positioned parent and keeps clear of the heading. */
export function PixelHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  const heading = useRef<HTMLDivElement>(null);
  const [avoid] = useState(() => [heading]);
  return (
    <>
      <PixelField avoid={avoid} className="absolute top-0 left-1/2 h-[334px] w-full max-w-[1218px] -translate-x-1/2" />
      <div ref={heading} className={`relative ${className}`}>
        {children}
      </div>
    </>
  );
}
