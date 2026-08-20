/**
 * page.tsx
 * ----------------------------------------------------------------------------
 * The home page. Composes every section in order; all heavy lifting
 * (animation, data, layout chrome) lives in the individual components so
 * this file stays a clean, readable table of contents for the page.
 */

import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";

// Projects pulls in GSAP + ScrollTrigger purely to drive its desktop-only
// horizontal scroll rail. Splitting it into its own chunk keeps that cost
// out of the main bundle that every other section ships in. Still rendered
// on the server (ssr stays on) so there's no layout shift or SEO loss —
// this only affects how the client JS is chunked.
const Projects = dynamic(() =>
  import("@/components/sections/projects").then((mod) => mod.Projects)
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}