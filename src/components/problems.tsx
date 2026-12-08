"use client";

import { useRef } from "react";
import { siFacebook, siInstagram, siReddit, siTelegram, siTiktok, siX } from "simple-icons";
import { PixelField } from "./pixel-field";
import { SectionHeading } from "./ui";

/* Platforms — Figma "Platforms" (16:545) / "Platform strip" (8:103). WhatsApp is not searched, so it is left out.
   Grey brand icons only, no names (Simple Icons, CC0) loop slowly sideways; the list is doubled so the loop is seamless. */
const platformLogos = [siTiktok, siInstagram, siFacebook, siTelegram, siReddit, siX];

export function Platforms() {
  return (
    <section aria-label="Platforms" className="flex flex-col items-center gap-6 border-line-strong py-14 max-sm:border-t">
      <p className="px-6 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 uppercase">Finds your customers on</p>
      <div className="w-full max-w-[1000px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <ul className="logo-loop flex w-max">
          {[...platformLogos, ...platformLogos].map((p, i) => (
            <li
              key={`${p.slug}-${i}`}
              aria-hidden={i >= platformLogos.length || undefined}
              title={p.title}
              className="flex shrink-0 items-center px-8 text-fg-2 sm:px-12"
            >
              <svg viewBox="0 0 24 24" role="img" aria-label={p.title} className="size-8 fill-current">
                <path d={p.path} />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Problems — Figma "Problems" (16:547): pixel field behind the heading, three joined hairline cells. */
const problems = [
  ["The right people never see it", "You post every day, but the people who’d actually buy aren’t the ones scrolling past."],
  ["Ads eat the budget first", "Paid ads burn through your money before you’ve learned which audience actually converts."],
  [
    "Your customers are in places you can’t search",
    "Group chats, niche TikToks and campus circles don’t show up in any search bar.",
  ],
];

export function Problems() {
  const heading = useRef<HTMLDivElement>(null);
  return (
    <section aria-labelledby="problem-title" className="relative flex flex-col items-center gap-16 border-t border-line-strong px-6 pt-[120px] lg:px-0">
      <PixelField avoid={[heading]} className="absolute top-0 left-1/2 h-[334px] w-full max-w-[1218px] -translate-x-1/2" />
      <div ref={heading} className="relative">
        <SectionHeading
          id="problem-title"
          eyebrow="The problem"
          title="Posting isn’t the problem."
          italic="Reaching the right people is."
        />
      </div>
      <div className="relative grid w-full max-w-[1220px] border-t border-line-strong md:grid-cols-3">
        {problems.map(([title, body]) => (
          <div key={title} className="flex flex-col gap-3 border-x border-t border-line-strong px-8 pt-10 pb-8">
            <h3 className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{title}</h3>
            <p className="text-[14px] leading-5 text-fg-2">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
