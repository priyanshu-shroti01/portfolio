import { Aurora } from "@/components/background/Aurora";
import { StarField } from "@/components/background/StarField";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Hero } from "@/sections/Hero";
import { WhatIBuild } from "@/sections/WhatIBuild";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { BusinessShowcase } from "@/sections/BusinessShowcase";
import { Offerings } from "@/sections/Offerings";
import { Process } from "@/sections/Process";
import { Contact } from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Aurora />
      <StarField />
      <ScrollProgress />
      <Navbar />

      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent-gradient focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-base-900"
      >
        Skip to content
      </a>

      <main>
        <Hero />
        <WhatIBuild />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <BusinessShowcase />
        <Offerings />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
