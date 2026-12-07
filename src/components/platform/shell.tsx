import type { ReactNode } from "react";

/* Shared pieces of the Platform section (Figma "Platform" 32:654, attio-style stage grid). */

/* Stage: header line, big product window on a surface band, then two detail cells. */
export function Stage({
  id,
  lead,
  rest,
  window,
  details,
  last,
}: {
  id: string;
  lead: string;
  rest: string;
  window: ReactNode;
  details: [ReactNode, ReactNode];
  last?: boolean;
}) {
  return (
    <article id={id} data-stage className={`scroll-mt-[96px] ${last ? "" : "border-b border-line-strong"}`}>
      <div className="p-6 md:p-10">
        <p className="max-w-[620px] text-[20px] leading-7 font-medium tracking-[-0.01em]">
          {lead} <span className="text-fg-3">{rest}</span>
        </p>
      </div>
      <div className="overflow-x-auto border-t border-line-strong bg-surface p-4 sm:p-6 md:p-12">{window}</div>
      <div className="grid border-t border-line-strong md:grid-cols-2">
        <div className="flex flex-col gap-6 border-line-strong p-6 md:border-r md:p-10">{details[0]}</div>
        <div className="flex flex-col gap-6 border-t border-line-strong p-6 md:border-t-0 md:p-10">{details[1]}</div>
      </div>
    </article>
  );
}

/* Product window: top bar with three dots, title and a chip. */
export function Window({ title, chip, children, minWidth = 0 }: { title: string; chip?: ReactNode; children: ReactNode; minWidth?: number }) {
  return (
    <div aria-hidden className={`overflow-hidden rounded-[12px] border border-line-subtle bg-surface-inner ${minWidth ? "md:min-w-[760px]" : ""}`}>
      <div className="flex items-center gap-2 border-b border-line-subtle px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-btn-secondary" />
        ))}
        <span className="text-[14px] leading-5 text-fg-2">{title}</span>
        <span className="flex-1" />
        {chip}
      </div>
      {children}
    </div>
  );
}

export function DetailTitle({ lead, rest }: { lead: string; rest: string }) {
  return (
    <p className="text-[16px] leading-6 tracking-[-0.005em]">
      {lead} <span className="text-fg-3">{rest}</span>
    </p>
  );
}

export function Chip({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "brand" | "done" | "working" }) {
  const tones = {
    neutral: "bg-btn-secondary text-fg-2",
    brand: "bg-brand-tint text-fg-brand",
    done: "bg-[rgb(0_200_117/0.12)] text-done",
    working: "bg-[rgb(253_171_61/0.12)] text-working",
  };
  return <span className={`inline-flex items-center rounded-full px-2 py-[3px] text-[12px] leading-4 whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}

export function MiniButton({
  children,
  primary,
  cursor,
  className = "",
}: {
  children: ReactNode;
  primary?: boolean;
  cursor?: string;
  className?: string;
}) {
  return (
    <span
      data-cursor={cursor}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] leading-[14px] font-semibold tracking-[0.04em] uppercase transition-[background-color,color,transform] duration-150 ${
        primary ? "bg-brand text-white" : "bg-btn-secondary text-fg"
      } ${className}`}
    >
      {children}
    </span>
  );
}
