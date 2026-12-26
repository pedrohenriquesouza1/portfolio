import type { ProjectPreview } from "../types/project";
import { Arrow } from "./Arrow";
import { Link } from "react-router";

export function ProjectCard({ project, featured }: { project: ProjectPreview; featured: boolean }) {
  return (
    <article className={featured ? "md:col-span-2" : "min-w-0"}>
      <Link className="block" to={`/projetos/${project.slug}`}>
        <div className="group">
          <div
            className={`grid place-items-center overflow-hidden rounded-xl ${featured ? "aspect-[20/11] bg-[#34322f]" : "aspect-[99/70] bg-[#2e3237] [article:last-child_&]:bg-[#27292c]"}`}
          >
            <img
              src={project.cover}
              alt={project.alt}
              loading="lazy"
              width={featured ? 1600 : 900}
              height={featured ? 866 : 620}
              className="w-[86%] rounded-md shadow-xl transition-transform duration-350 group-hover:scale-103"
            />
          </div>
          <h3
            className={`mt-4 flex items-center justify-between gap-2 tracking-[-0.04em] wrap-anywhere md:mt-6 ${featured ? "text-2xl md:text-[1.875rem]" : "text-[1.3125rem] font-medium md:text-2xl"}`}
          >
            {project.title}
            <Arrow className="size-5 shrink-0 text-action md:size-6" />
          </h3>
        </div>
      </Link>
      <p className="mt-2 max-w-[46rem] md:mt-3 md:text-[1.0625rem]">{project.summary}</p>
    </article>
  );
}
