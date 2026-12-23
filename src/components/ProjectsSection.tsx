import { useEffect, useRef } from "react";
import { projects } from "../data/projects";
import { home } from "../locales/pt-BR";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = grid.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        element.classList.add("projects-visible");
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="border-b border-rule py-14 md:py-24"
      tabIndex={-1}
    >
      <h2 id="projects-title">{home.projects}</h2>
      <div ref={grid} className="mt-6 grid gap-x-8 gap-y-10 md:mt-10 md:grid-cols-2 md:gap-y-16">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}
