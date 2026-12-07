import type { Metadata } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "GetOutflow — Your customers are out there. We’ll find them.",
  description:
    "Describe your business in a two-minute chat. GetOutflow maps the communities, creators and group admins who can put you in front of the people most likely to buy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${instrument.variable} h-full`}>
      <body className="min-h-full bg-page text-fg">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
