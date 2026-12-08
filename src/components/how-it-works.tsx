import type { ReactNode } from "react";
import { FitBox } from "./fit-box";
import { PixelField } from "./pixel-field";
import { Eyebrow, SectionHeading } from "./ui";

/* How it works — Figma "How it works" (16:553): three joined Feature card cells, each with a 220px media mock. */

/* Line pulse, after pewbeam.com's feature cards: a hairline joins the parts of each mock and three
   orange dashes (long+faint, mid, short+bright) slide along it. Drawn in a 374×220 box, the panel's
   size at full width; it stretches sideways on narrower cards without thickening the stroke. */
const dashes = [
  [14, 0.2],
  [10, 0.5],
  [6, 0.85],
] as const;

function LinePulse({ paths, delay = 0 }: { paths: string[]; delay?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 374 220"
      preserveAspectRatio="none"
      fill="none"
      strokeWidth={1}
      strokeLinecap="round"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="var(--color-line-strong)" vectorEffect="non-scaling-stroke" />
          {dashes.map(([len, op]) => (
            <path
              key={len}
              d={d}
              pathLength={100}
              stroke="var(--color-fg-brand)"
              vectorEffect="non-scaling-stroke"
              className="line-pulse"
              style={{ strokeDasharray: `${len} ${100 - len}`, opacity: op, animationDelay: `${delay + i * 1.2}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

function MediaChat() {
  return (
    <div className="relative flex h-full flex-col gap-2.5 px-5 pt-5">
      <LinePulse paths={["M20 52H14Q10 52 10 56V146Q10 150 14 150H200"]} />
      <div className="relative flex flex-col gap-1 self-start rounded-[12px] border-[0.5px] border-line bg-raised px-3 py-2.5">
        <p className="text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-brand uppercase">From your website</p>
        <p className="text-[14px] leading-5">Who usually buys from you first?</p>
      </div>
      <div className="relative flex gap-1.5">
        {["Nursing students", "New mums", "Shop owners"].map((c) => (
          <span key={c} className="rounded-full bg-btn-secondary px-2.5 py-1.5 text-[12px] leading-4 whitespace-nowrap text-fg-2">
            {c}
          </span>
        ))}
      </div>
      <div className="relative flex justify-end">
        <span className="rounded-[12px] bg-brand px-3 py-2.5 text-[14px] leading-5 text-white">
          Mostly final-year nursing students
        </span>
      </div>
    </div>
  );
}

function MediaCommunities() {
  const rows = [
    ["#nursingstudent", "TikTok · 210k", "Very active", "94"],
    ["Lagos Mums Network", "Facebook · 48k", "Active", "88"],
    ["NaijaStudentHub", "Telegram · 19k", "Growing", "83"],
  ];
  return (
    <div className="relative flex h-full flex-col px-4 pt-4">
      <LinePulse
        delay={0.6}
        paths={["M300 25H362Q367 25 367 30V220", "M367 74H358", "M367 135H358", "M367 196H358"]}
      />
      <p className="relative pb-2.5 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 uppercase">Top matches · fit 80+</p>
      {rows.map(([n, s, a, f]) => (
        <div key={n} className="relative flex items-center gap-3 border-t border-line-subtle py-2.5">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="truncate text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{n}</p>
            <p className="text-[12px] leading-4 text-fg-3">{s}</p>
          </div>
          <span className="rounded-full bg-btn-secondary px-2 py-[3px] text-[12px] leading-4 text-fg-2">{a}</span>
          <span className="grid h-7 w-9 place-items-center rounded-[8px] bg-brand-tint text-[16px] leading-[22px] font-semibold text-fg-brand">
            {f}
          </span>
        </div>
      ))}
    </div>
  );
}

function Card({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-[10px] border-[0.5px] border-line bg-raised p-2.5">
      <p className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em] whitespace-nowrap">{name}</p>
      <p className="text-[12px] leading-4 text-fg-3">{role}</p>
    </div>
  );
}

function Column({ label, dot, children }: { label: string; dot: string; children: ReactNode }) {
  return (
    <div className="relative flex min-w-0 flex-1 flex-col gap-2">
      <p className="flex items-center gap-1.5 text-[12px] leading-4 text-fg-2">
        <span className={`size-1.5 rounded-full ${dot}`} />
        {label}
      </p>
      {children}
    </div>
  );
}

function MediaOutreach() {
  return (
    <div className="relative flex h-full gap-2 px-4 pt-4">
      <LinePulse delay={1.2} paths={["M70 168V188Q70 198 80 198H293Q303 198 303 188V130"]} />
      <Column label="Contacted" dot="bg-fg-3">
        <Card name="Tolu A." role="Group admin" />
        <Card name="Chidi O." role="Creator" />
      </Column>
      <Column label="Replied" dot="bg-working">
        <Card name="Amaka N." role="Class rep" />
      </Column>
      <Column label="Partner" dot="bg-done">
        <Card name="Femi B." role="Channel owner" />
        <span className="self-start rounded-full bg-brand-tint px-2 py-[3px] text-[12px] leading-4 text-fg-brand">42 clicks</span>
      </Column>
    </div>
  );
}

const steps = [
  {
    eyebrow: "Step 1 · Understand",
    title: "Tell us about your business",
    body: "Share your website, app store link or Instagram page. A two-minute AI chat turns your answers into customer groups.",
    media: <MediaChat />,
  },
  {
    eyebrow: "Step 2 · Find",
    title: "See where your customers gather",
    body: "We search TikTok, Instagram, Facebook, Telegram, Reddit and X, score every community for fit and list who runs it.",
    media: <MediaCommunities />,
  },
  {
    eyebrow: "Step 3 · Reach",
    title: "Pitch the people who run them",
    body: "Copy an AI-drafted pitch, send it from your own account, track replies and turn interested admins into partners.",
    media: <MediaOutreach />,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative flex scroll-mt-[72px] flex-col items-center gap-16 border-t border-line-strong px-6 py-[120px] lg:px-0"
    >
      {/* Fills the band between the cards and the Platform section. */}
      <PixelField edge={-1} gain={0.85} top={2.5} className="absolute bottom-0 left-1/2 h-[120px] w-full max-w-[1218px] -translate-x-1/2" />
      <SectionHeading
        id="how-title"
        eyebrow="How it works"
        title="Three steps from your website"
        italic="to your first partner."
        body="Understand, find, reach. At every step you can see what to do next."
      />
      <ol className="grid w-full max-w-[1220px] grid-cols-[minmax(0,1fr)] border-y border-line-strong lg:grid-cols-3">
        {steps.map((s) => (
          <li key={s.eyebrow} className="flex min-w-0 flex-col border border-line-strong px-4 pt-4 pb-8">
            <FitBox width={374} height={220} className="rounded-[14px] border-[0.5px] border-line bg-surface-inner">
              <div aria-hidden className="h-full">
                {s.media}
              </div>
            </FitBox>
            <div className="flex flex-col gap-3 px-4 pt-6">
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <h3 className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{s.title}</h3>
              <p className="text-[14px] leading-5 text-fg-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
