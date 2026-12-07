import Link from "next/link";
import { Logo } from "./ui";

/* Footer — Figma "Footer" Breakpoint=Desktop, Style=Stripes (22:216), after mistral.ai.
   Link columns and brand row sit between the page rails; orange stripes close the page. */
const columns = [
  {
    title: "Product",
    links: [
      ["How it works", "#how-it-works"],
      ["Why GetOutflow", "#why"],
      ["FAQ", "#faq"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Book a demo", "/demo"],
      ["Log in", "/login"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy policy", "/privacy"],
      ["Terms of service", "/terms"],
    ],
  },
];

const stripes = ["#ff8a6b", "#ff7050", "#ff5a36", "#d93a16", "#a8290b"];
const inner = "mx-auto w-full max-w-[1220px] border-x border-line-strong";

export function Footer() {
  return (
    <footer className="relative bg-page">
      <div className="border-t border-line-strong">
        <nav aria-label="Footer" className={`${inner} grid sm:grid-cols-3`}>
          {columns.map((c, i) => (
            <div
              key={c.title}
              className={`flex flex-col gap-3 px-8 pt-8 pb-10 ${i < 2 ? "border-b border-line-strong sm:border-r sm:border-b-0" : ""}`}
            >
              <p className="pb-5 text-[16px] leading-6 tracking-[-0.005em] text-fg-3">{c.title}</p>
              {c.links.map(([label, href]) => (
                <Link key={label} href={href} className="self-start text-[16px] leading-6 tracking-[-0.005em] text-fg transition-colors hover:text-fg-brand">
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line-strong">
        <div className={`${inner} flex flex-wrap items-center justify-between gap-4 px-8 py-7`}>
          <Logo />
          <p className="font-serif text-[24px] leading-7 tracking-[-0.01em] text-fg-2 italic">Your customers are out there. We’ll find them.</p>
        </div>
      </div>
      <div className="border-t border-line-strong">
        <div className={`${inner} flex h-[220px] flex-wrap items-end justify-between gap-2 px-8 pb-6 text-[12px] leading-4 text-fg-3`}>
          <p>© 2026 GetOutflow. All rights reserved.</p>
          <p>Made for founders in Nigeria and beyond</p>
        </div>
        <div aria-hidden>
          {stripes.map((c) => (
            <div key={c} className="h-10" style={{ background: c }} />
          ))}
        </div>
      </div>
    </footer>
  );
}
