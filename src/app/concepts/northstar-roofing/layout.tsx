import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, Inter } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-ns-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ns-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Northstar Roofing — Website Concept" },
  alternates: { canonical: "/concepts/northstar-roofing" },
  description:
    "Concept marketing website for a fictional Dallas–Fort Worth roofing company. Designed and built by Priyanshu Shroti.",
};

export default function NorthstarRoofingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div
      className={`${archivo.variable} ${inter.variable} min-h-screen bg-slate-950 text-slate-100 antialiased [font-family:var(--font-ns-body)]`}
    >
      {children}
    </div>
  );
}
