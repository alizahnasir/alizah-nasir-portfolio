import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { About } from "@/components/sections/about";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import { DesignGallery } from "@/components/sections/design-gallery";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { MarqueeRibbon } from "@/components/ui/marquee-ribbon";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <MarqueeRibbon />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <DesignGallery />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
