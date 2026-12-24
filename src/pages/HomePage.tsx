import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { TechnologiesSection } from "../components/TechnologiesSection";
import { home } from "../locales/pt-BR";

export default function HomePage() {
  return (
    <>
      <title>{home.title}</title>
      <meta name="description" content={home.description} />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechnologiesSection />
      <ContactSection />
    </>
  );
}
