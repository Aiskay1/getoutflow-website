import { HeroApp } from "./hero-app";
import { Button, Eyebrow } from "./ui";

/* Hero — Figma "Hero" (16:321) in "Landing / Desktop v2". */
export function Hero() {
  return (
    <section className="relative flex flex-col items-center overflow-hidden pb-[120px]">
      {/* Glow + bottom fade (Figma "Background" 16:323), animated: three blobs drift out of phase */}
      <div aria-hidden className="pointer-events-none absolute top-[-72px] left-1/2 h-[1400px] w-[1440px] -translate-x-1/2 overflow-hidden">
        <div
          className="hero-glow hero-glow-a"
          style={{ left: 90, top: 440, width: 1260, height: 660, background: "radial-gradient(closest-side, rgb(255 90 54 / 0.2) 40%, rgb(255 90 54 / 0.08) 75%, transparent)" }}
        />
        <div
          className="hero-glow hero-glow-b"
          style={{ left: 270, top: 380, width: 900, height: 460, background: "radial-gradient(closest-side, rgb(217 58 22 / 0.5), rgb(217 58 22 / 0.16) 60%, transparent)" }}
        />
        <div
          className="hero-glow hero-glow-c"
          style={{ left: 420, top: 330, width: 600, height: 360, background: "radial-gradient(closest-side, rgb(255 112 80 / 0.4), transparent)" }}
        />
        <div
          className="hero-glow hero-glow-d"
          style={{ left: 520, top: 470, width: 400, height: 280, background: "radial-gradient(closest-side, rgb(255 138 107 / 0.38), transparent)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-b from-page/0 to-page" />
      </div>

      <div className="relative flex flex-col items-center gap-7 px-6 pt-28 text-center">
        <Eyebrow pill>Built for B2C founders</Eyebrow>
        <h1 className="font-serif text-[56px] leading-[56px] tracking-[-0.02em] text-fg md:text-[88px] md:leading-[88px]">
          Your customers are out there.
          <br />
          We’ll find them.
        </h1>
        <p className="max-w-[580px] text-[18px] leading-7 tracking-[-0.005em] text-fg-2">
          Describe your business in a two-minute chat. GetOutflow maps the communities, creators and group admins who
          can put you in front of the people most likely to buy.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <Button size="lg" href="/demo" arrow>
            Book a demo
          </Button>
          <Button size="lg" variant="secondary" href="#how-it-works">
            See how it works
          </Button>
        </div>
        <p className="text-[14px] leading-5 text-fg-3">
          No public signup. After your demo, we send you a one-time setup link.
        </p>
      </div>

      <div className="relative w-full max-w-[1222px] px-4 pt-14 md:pt-20 xl:px-0">
        <HeroApp />
      </div>
    </section>
  );
}
