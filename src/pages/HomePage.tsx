import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { PageMetadata } from "../components/PageMetadata";
import { ProjectsSection } from "../components/ProjectsSection";
import { TechnologiesSection } from "../components/TechnologiesSection";
import { home } from "../locales/pt-BR";

export default function HomePage() {
  return (
    <>
      <PageMetadata path="/" title={home.title} description={home.description} />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechnologiesSection />
      <ContactSection />
    </>
  );
}
