"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui";

/* Burger menu for phones and tablets (below lg, where the centred links are hidden).
   Opens a panel under the header with the page links, Log in and Book a demo. */
export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="grid size-10 place-items-center rounded-full bg-btn-secondary text-fg transition-colors hover:bg-btn-secondary-hover"
      >
        {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="app-fade absolute inset-x-0 top-full flex h-[calc(100dvh-100%)] flex-col border-t border-line-strong bg-page px-5 pt-4 pb-8"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="border-b border-line-strong py-4 text-[20px] leading-7 font-medium tracking-[-0.01em] text-fg"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2.5">
            <Button size="lg" variant="secondary" href="/login" className="w-full">
              Log in
            </Button>
            <Button size="lg" href="/demo" arrow className="w-full">
              Book a demo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
