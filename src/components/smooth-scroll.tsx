"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/* Slow, eased page scrolling (Lenis) for mouse and trackpad. The wheel glides instead of
   jumping; phones and tablets keep native scrolling. In-page links (#faq…) glide too and stop below the sticky header
   (each section's scroll-margin). Off for people who ask for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    // Mouse/trackpad only: phones keep native touch scrolling, and their in-page links already
    // glide natively (html scroll-behavior: smooth + scroll-margin).
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({
      lerp: 0.075, // lower = slower, softer glide (Lenis default is 0.1)
      wheelMultiplier: 0.85,
      autoRaf: true,
    });

    // Our own anchor handling: Lenis' built-in one skips a link whose hash is already in the URL.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.4 });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
  return null;
}
