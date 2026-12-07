import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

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
  primary: "bg-brand text-white hover:bg-brand-hover",
  secondary: "bg-btn-secondary text-fg hover:bg-btn-secondary-hover",
  ghost: "text-fg hover:bg-btn-secondary",
};

export function Button({ variant = "primary", size = "md", arrow, href, children, className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-[12px] leading-[14px] font-semibold tracking-[0.04em] uppercase whitespace-nowrap transition-colors ${
        size === "lg" ? "h-11 px-5" : "h-9 px-4"
      } ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4" strokeWidth={2} />}
    </Link>
  );
}

/* Eyebrow — Figma "Eyebrow" (3:97). Orange uppercase label; pill style for the hero. */
export function Eyebrow({ children, pill, className = "" }: { children: ReactNode; pill?: boolean; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-brand uppercase ${
        pill ? "rounded-full border border-line-brand bg-surface-inner px-3 py-1.5" : ""
      } ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-[1px] bg-fg-brand" />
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

/* Section heading pair used across the page: white first line, muted serif italic second line. */
export function SerifTitle({ lines, className = "", ...rest }: { lines: [string, string?] } & ComponentProps<"h2">) {
  return (
    <h2 className={`font-serif text-fg ${className}`} {...rest}>
      {lines[0]}
      {lines[1] && (
        <>
          <br />
          <em className="text-fg-3">{lines[1]}</em>
        </>
      )}
    </h2>
  );
}
