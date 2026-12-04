import { Header } from "@/components/Header";
import { About } from "@/sections/About";
import { Approach } from "@/sections/Approach";
import { Builds } from "@/sections/Builds";
import { Clients } from "@/sections/Clients";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Builds />
        <Approach />
        <Clients />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
