import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import ctaPhoto from "../../public/figma/cta/cta-photo.png";
import { PixelHeading } from "./pixel-field";
import { Button, SectionHeading } from "./ui";

/* FAQ — Figma "FAQ" (16:572) / "FAQ item" (6:127). Native <details>: plus when closed, minus when open. */
const faqs = [
  [
    "Does GetOutflow post for me?",
    "No. GetOutflow drafts every pitch and post. You copy it, send it from your own account, then mark it as sent in the app.",
  ],
  [
    "Which platforms does it search?",
    "TikTok, Instagram, Facebook, Telegram, Reddit and X. WhatsApp groups can’t be searched directly, so we point you to the people who run them.",
  ],
  [
    "How long does setup take?",
    "About two minutes of chat, then the search runs for two to three minutes. You can leave the page and come back.",
  ],
  [
    "Can my team help with outreach?",
    "Yes. Invite teammates to a business and they’ll only see the businesses they’re a member of.",
  ],
  ["How do I get an account?", "Book a demo. There’s no public signup: after the call we send you a one-time setup link."],
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative flex scroll-mt-[72px] flex-col items-center gap-14 border-t border-line-strong px-6 py-[120px]">
      <PixelHeading>
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions founders ask" italic="before booking a demo." />
      </PixelHeading>
      <div className="relative w-full max-w-[800px]">
        {faqs.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <span className="flex-1 text-[20px] leading-7 font-medium tracking-[-0.01em]">{q}</span>
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-btn-secondary transition-colors group-hover:bg-btn-secondary-hover">
                <Plus className="size-4 group-open:hidden" strokeWidth={2} />
                <Minus className="hidden size-4 group-open:block" strokeWidth={2} />
              </span>
            </summary>
            <p className="-mt-3 max-w-[680px] pb-6 text-[16px] leading-6 tracking-[-0.005em] text-fg-2">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* Closing CTA — Figma "Closing CTA" (22:820). Photo behind the content, fading into the page black.
   The photo is an AI-generated stand-in (night market under orange lights); swap in a real one later. */
export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="relative flex flex-col items-center gap-9 overflow-hidden border-t border-line-strong px-6 pt-[140px] pb-[300px]">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[810px]">
        <Image src={ctaPhoto} alt="" fill sizes="100vw" className="object-cover" placeholder="blur" />
        <div className="absolute inset-x-0 top-0 h-[55.06%] bg-gradient-to-b from-page to-page/0" />
        <div className="absolute inset-x-0 bottom-0 h-[27.16%] bg-gradient-to-b from-page/0 to-page" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_42.86%_at_50%_42.86%,rgb(3_3_3/0)_45%,rgb(3_3_3/0.85)_100%)]" />
      </div>
      <div className="relative flex max-w-[720px] flex-col items-center gap-4 text-center">
        <p className="text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-brand uppercase">Get started</p>
        <h2 id="cta-title" className="font-serif text-[48px] leading-[50px] tracking-[-0.02em] md:text-[76px] md:leading-[76px]">
          Stop guessing where
          <br />
          <em>your customers are.</em>
        </h2>
        <p className="text-[18px] leading-7 tracking-[-0.005em] text-fg-2">
          Book a demo, walk us through your business and get your first ranked list of communities.
        </p>
      </div>
      <Button size="lg" href="/demo" arrow className="relative">
        Book a demo
      </Button>
    </section>
  );
}
