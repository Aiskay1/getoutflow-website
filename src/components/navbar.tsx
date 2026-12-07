import Link from "next/link";
import { MobileMenu } from "./mobile-menu";
import { Button, Logo } from "./ui";

/* Navbar — Figma "Navbar" (4:113). Logo, centred links, Log in + Book a demo. */
const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Why GetOutflow", href: "#why" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-strong bg-page/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-5 sm:h-[71px] sm:px-10">
        <Link href="/" aria-label="GetOutflow home">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-[15px] leading-5 text-fg-2 transition-colors hover:bg-btn-secondary hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Button variant="ghost" href="/login" className="max-sm:hidden">
            Log in
          </Button>
          <Button href="/demo" arrow className="max-sm:hidden">
            Book a demo
          </Button>
          <MobileMenu links={links} />
        </div>
      </nav>
    </header>
  );
}
