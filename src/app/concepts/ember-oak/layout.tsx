import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Ember & Oak — Website Concept" },
  alternates: { canonical: "/concepts/ember-oak" },
  description:
    "Website concept for Ember & Oak, a fictional wood-fired kitchen and bar in Austin, Texas. Designed and built by Priyanshu Shroti.",
};

export default function EmberOakLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${fraunces.variable} ${manrope.variable} min-h-screen overflow-x-clip bg-[#171210] text-[#f5efe6] antialiased selection:bg-[#e8763a] selection:text-[#1a0f08] [font-family:var(--font-manrope),ui-sans-serif,system-ui,sans-serif]`}
    >
      {children}
    </div>
  );
}
