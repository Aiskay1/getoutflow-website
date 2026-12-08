import { ClosingCta, Faq } from "@/components/faq-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { Platform } from "@/components/platform/platform";
import { Platforms, Problems } from "@/components/problems";
import { Facts, Why } from "@/components/why-facts";

/* Landing page — Figma "Landing / Desktop v2" (file YVgLx0beBbyCIVnRXjqrjx, Website page).
   Two hairline rails run at the 1220px content edges from below the hero and platform strip to the footer. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <Platforms />
        {/* The rails start below the hero and its platform strip */}
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-[1220px] -translate-x-1/2 border-x border-line-strong xl:block"
          />
          <Problems />
          <HowItWorks />
          <Platform />
          <Why />
          <Facts />
          <Faq />
          <ClosingCta />
        </div>
      </main>
      <Footer />
    </>
  );
}
