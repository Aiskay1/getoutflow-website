"use client";

import { useEffect, useRef, useState } from "react";
import { PixelHeading } from "../pixel-field";
import { Eyebrow } from "../ui";
import { StageFind } from "./stage-find";
import { StageGrow } from "./stage-grow";
import { StageKnow } from "./stage-know";
import { StageReach } from "./stage-reach";

/* Platform — Figma "Platform" (32:654), after attio.com's Platform block.
   Left stage nav is sticky and highlights the stage in view. */
const stages = [
  { id: "stage-know", label: "Know your customers" },
  { id: "stage-find", label: "Find communities" },
  { id: "stage-reach", label: "Reach gatekeepers" },
  { id: "stage-grow", label: "Grow with partners" },
];

export function Platform() {
  const [active, setActive] = useState(stages[0].id);
  const bar = useRef<HTMLUListElement>(null);

  // Phones: keep the active pill in view inside the sticky bar (scrolls the bar only, never the page).
  useEffect(() => {
    const ul = bar.current;
    const pill = ul?.querySelector<HTMLElement>(
      `[data-stage-pill="${active}"]`,
    );
    if (!ul || !pill) return;
    ul.scrollTo({
      left: pill.offsetLeft - (ul.clientWidth - pill.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  useEffect(() => {
    const els = stages
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="platform-title"
      className="relative flex flex-col items-center gap-20 border-t border-line-strong pt-[120px]"
    >
      <div className="w-full max-w-[1220px] px-6 lg:pl-10">
        <PixelHeading className="flex max-w-[780px] flex-col items-start gap-5">
          <Eyebrow pill>Platform</Eyebrow>
          <h2
            id="platform-title"
            className="max-w-[780px] font-serif text-[32px] leading-[36px] tracking-[-0.015em] md:text-[40px] md:leading-[44px]"
          >
            Your growth team, in one workspace.{" "}
            <em>
              It learns who buys, finds where they gather and drafts the pitch.
              You just send it.
            </em>
          </h2>
        </PixelHeading>
      </div>

      <div className="grid w-full max-w-[1220px] border-t border-line-strong lg:grid-cols-[280px_1fr]">
        <nav
          aria-label="Platform stages"
          className="hidden border-r border-line-strong lg:block"
        >
          <ul className="sticky top-[72px] flex flex-col gap-1 py-10 pr-8 pl-10">
            {stages.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={on ? "true" : undefined}
                    className={`flex items-center gap-3.5 py-2 text-[16px] leading-6 tracking-[-0.005em] transition-colors ${
                      on ? "text-fg" : "text-fg-3 hover:text-fg-2"
                    }`}
                  >
                    <span
                      className={`h-[18px] w-0.5 bg-fg-brand transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                    />
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="min-w-0">
          {/* Phones and tablets: the stage list becomes a sticky bar under the header */}
          <nav
            aria-label="Platform stages"
            className="sticky top-[65px] z-30 border-b border-line-strong bg-page/90 backdrop-blur-md sm:top-[72px] lg:hidden"
          >
            <ul
              ref={bar}
              className="flex gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6"
            >
              {stages.map((s) => {
                const on = s.id === active;
                return (
                  <li key={s.id} className="shrink-0">
                    <a
                      href={`#${s.id}`}
                      data-stage-pill={s.id}
                      aria-current={on ? "true" : undefined}
                      className={`block rounded-full px-3.5 py-2 text-[14px] leading-5 whitespace-nowrap transition-colors ${
                        on ? "bg-btn-secondary text-fg" : "text-fg-3"
                      }`}
                    >
                      {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <StageKnow />
          <StageFind />
          <StageReach />
          <StageGrow />
        </div>
      </div>
    </section>
  );
}
