import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/* Button — Figma "Button" (3:90). Pill, uppercase 12px SemiBold label.
   Primary = white on #D93A16, Secondary = dark pill, Ghost = text-only. Md 36px, Lg 44px. */
type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
  href: string;
  children: ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-brand text-white",
  secondary: "bg-btn-secondary text-fg",
  ghost: "text-fg hover:bg-btn-secondary",
};

/* Water fill: on hover a rolling wave rises from the bottom until the button is full. */
const waves = {
  primary: "bg-[#a8290b]",
  secondary: "bg-[#34302e]",
};

export function Button({ variant = "primary", size = "md", arrow, href, children, className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group/btn relative isolate inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full text-[12px] leading-[14px] font-semibold tracking-[0.04em] uppercase whitespace-nowrap transition-colors ${
        size === "lg" ? "h-11 px-5" : "h-9 px-4"
      } ${variants[variant]} ${className}`}
    >
      {variant !== "ghost" && <span aria-hidden className={`btn-wave ${waves[variant]}`} />}
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4" strokeWidth={2} />}
    </Link>
  );
}

/* Eyebrow — Figma "Eyebrow" (3:97). Orange uppercase label; the pill style (with dot) is for the hero. */
export function Eyebrow({ children, pill, className = "" }: { children: ReactNode; pill?: boolean; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-brand uppercase ${
        pill ? "rounded-full border border-line-brand bg-surface-inner px-3 py-1.5" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* Logo — Figma "Logo" (4:39). Placeholder mark + wordmark until the real logo arrives. */
export function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  const s = size / 28;
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: 10 * s }}>
      <span
        className="grid shrink-0 place-items-center bg-brand text-white"
        style={{ width: size, height: size, borderRadius: 8 * s }}
      >
        <ArrowUpRight aria-hidden style={{ width: 16 * s, height: 16 * s }} strokeWidth={2} />
      </span>
      <span className="font-semibold text-fg" style={{ fontSize: 20 * s, lineHeight: `${28 * s}px`, letterSpacing: `${-0.2 * s}px` }}>
        GetOutflow
      </span>
    </span>
  );
}

/* Section heading — Figma "Section heading" (4:129). Eyebrow, then a serif title in two lines:
   upright, then italic (Display/L 56/58). Optional body. Max width 720. */
export function SectionHeading({
  eyebrow,
  title,
  italic,
  body,
  align = "center",
  className = "",
  id,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  body?: string;
  align?: "center" | "left";
  className?: string;
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={`flex max-w-[720px] flex-col gap-4 ${center ? "items-center text-center" : "items-start"} ${className}`}>
      {eyebrow && <Eyebrow pill>{eyebrow}</Eyebrow>}
      <h2 id={id} className="font-serif text-[40px] leading-[42px] tracking-[-0.02em] text-fg md:text-[56px] md:leading-[58px]">
        {title}
        {italic && (
          <>
            <br />
            <em>{italic}</em>
          </>
        )}
      </h2>
      {body && <p className="text-[18px] leading-7 tracking-[-0.005em] text-fg-2">{body}</p>}
    </div>
  );
}
