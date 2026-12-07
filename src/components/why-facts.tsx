import { CountUp } from "./count-up";
import { SectionHeading } from "./ui";

/* Why GetOutflow — Figma "Why GetOutflow" (16:559): heading left, three joined reason cells right. */
const reasons = [
  [
    "Works where your customers really are",
    "Campus networks, group chats and niche creators, reached through the people who run them.",
  ],
  [
    "You approve everything",
    "GetOutflow never sends or posts for you. Every pitch and post is a draft you copy and send yourself.",
  ],
  [
    "Tested on our own products first",
    "We’re founders too. GetOutflow is built and tested on our own startups, starting with NursesFlow.",
  ],
];

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="flex scroll-mt-[72px] justify-center border-t border-line-strong px-6 py-[120px] lg:px-0">
      <div className="flex w-full max-w-[1220px] flex-col gap-12 lg:flex-row lg:items-start lg:gap-0">
        <div className="flex-1 lg:pr-16 lg:pl-10">
          <SectionHeading
            id="why-title"
            align="left"
            eyebrow="Why GetOutflow"
            title="Made for B2C startups"
            italic="without a big ad budget."
            body="Built for founders who need their first hundred customers, not a marketing team."
          />
        </div>
        <ul className="flex w-full flex-col border-y border-l border-line-strong lg:w-[520px]">
          {reasons.map(([title, body]) => (
            <li key={title} className="flex flex-col gap-3 border border-line-strong px-8 pt-10 pb-8">
              <h3 className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{title}</h3>
              <p className="text-[14px] leading-5 text-fg-2">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Facts — Figma "Facts" (16:566). Real numbers only. */
const facts = [
  ["6", "platforms searched in one run"],
  ["2 min", "AI chat to understand your business"],
  ["2–3 min", "to your first ranked list of communities"],
  ["1", "follow-up per person, never a chain"],
];

export function Facts() {
  return (
    <section aria-label="GetOutflow in numbers" className="flex justify-center border-t border-line-strong px-6 py-[120px] lg:px-0">
      <dl className="grid w-full max-w-[1220px] grid-cols-2 gap-6 lg:grid-cols-4 lg:px-10">
        {facts.map(([n, label], i) => (
          <div key={label} className="flex flex-col-reverse gap-2 border-t border-line-strong pt-6">
            <dt className="text-[14px] leading-5 text-fg-3">{label}</dt>
            <dd className="font-serif text-[48px] leading-[48px] tracking-[-0.02em] whitespace-nowrap md:text-[64px] md:leading-[64px]">
              <CountUp value={n} delay={i * 150} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
