import { ContactSection } from "../components/ContactSection";
import { TechnologiesSection } from "../components/TechnologiesSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { home } from "../locales/pt-BR";

export default function HomePage() {
  return (
    <>
      <title>{home.title}</title>
      <meta name="description" content={home.description} />
      <h1 className="py-16 text-display leading-[1.13] font-semibold wrap-anywhere text-title">
        {home.title}
      </h1>
      <ProjectsSection />
      <TechnologiesSection />
      <ContactSection />
    </>
  );
}
