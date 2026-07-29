import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio, { type PortfolioProject } from "@/components/Portfolio";
import Visualizer from "@/components/Visualizer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { getFeaturedProjects } from "@/lib/projects";
import { getSliderConfig } from "@/lib/slider";
import { getHeroSlides } from "@/lib/hero";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, slider, heroSlides] = await Promise.all([
    getFeaturedProjects() as Promise<PortfolioProject[]>,
    getSliderConfig(),
    getHeroSlides(),
  ]);
  const heroImages = heroSlides.map((s) => ({ url: s.url, alt: s.alt }));
  return (
    <>
      <Header />
      <main>
        <Hero slides={heroImages} />
        <Stats />
        <About />
        <Services />
        <Portfolio projects={projects} showAllProjectsLink />
        <Visualizer
          beforeUrl={slider.beforeUrl}
          beforeAlt={slider.beforeAlt}
          afterUrl={slider.afterUrl}
          afterAlt={slider.afterAlt}
          locationLabel={slider.locationLabel}
        />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
