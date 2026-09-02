import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

import { Hero } from "@/components/hero";

import { About } from "@/components/about";

import { Skills } from "@/components/skills";

import { Projects } from "@/components/projects";

import { Experience } from "@/components/experience";

import { Contact } from "@/components/contact";

import { Achievements } from "@/components/achievements";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
