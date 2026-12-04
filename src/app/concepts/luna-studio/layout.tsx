import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-luna-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-luna-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Luna Studio — Website Concept" },
  alternates: { canonical: "/concepts/luna-studio" },
  description:
    "Website concept for Luna Studio, a fictional hair & beauty studio in Miami, Florida. Designed and built by Priyanshu Shroti.",
};

export default function LunaStudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${cormorant.variable} ${inter.variable} min-h-screen overflow-x-clip bg-[#faf6f1] text-[#5c4a55] antialiased selection:bg-[#b1596b] selection:text-[#faf6f1] [font-family:var(--font-luna-sans),ui-sans-serif,system-ui,sans-serif]`}
    >
      {children}
    </div>
  );
}
