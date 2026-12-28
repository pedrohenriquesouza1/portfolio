import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArticleText } from "../components/ArticleText";
import { PageMetadata } from "../components/PageMetadata";
import { ProjectVideo } from "../components/ProjectVideo";
import { readProject } from "../data/projectContent";
import { technologyIcons } from "../data/technologies";
import { projects } from "../data/projects";
import { home, internal, name } from "../locales/pt-BR";
import type { Project } from "../types/project";
import NotFoundPage from "./NotFoundPage";

export default function ProjectPage({ project: providedProject }: { project?: Project }) {
  const { slug } = useParams();
  const [failedGif, setFailedGif] = useState<string>();
  const project: Project | undefined =
    providedProject ?? projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundPage />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = index >= 0 ? projects[index + 1] : undefined;
  const { title, summary, year, cover, alt, technologies, demo, site, repository } = project;
  const siteLabel = repository ? internal.siteWithRepository : internal.site;
  const { description, story, result } = readProject(project);
  const gif = "gif" in demo ? demo.gif : undefined;

  return (
    <article className="project-page">
      <PageMetadata
        path={`/projetos/${project.slug}`}
        title={`${title} · ${name}`}
        description={summary}
      />
      <header>
        <time className="text-sm text-action" dateTime={String(year)}>
          {year}
        </time>
        <h1 className="mt-4 text-display wrap-anywhere">{title}</h1>
        <p className="mt-6 text-[1.0625rem] md:text-xl">{summary}</p>
      </header>
      <section aria-labelledby="demo-title" className="my-14 md:my-20">
        <h2 id="demo-title" className="mb-7">
          {internal.demo}
        </h2>
        <figure>
          {"video" in demo ? (
            <ProjectVideo
              key={demo.video}
              src={demo.video}
              aspectRatio={demo.aspectRatio}
              poster={cover}
              alt={alt}
            />
          ) : (
            <picture>
              {gif && gif !== failedGif && (
                <source media="(prefers-reduced-motion: no-preference)" srcSet={gif} />
              )}
              <img
                src={cover}
                alt={"gif" in demo && gif !== failedGif ? demo.alt : alt}
                onError={() => setFailedGif(gif)}
                aria-describedby="demo-description"
                className="aspect-video w-full rounded-xl bg-[#27292c] object-contain"
              />
            </picture>
          )}
          <figcaption id="demo-description" className="mt-5 text-center">
            <ArticleText text={description} mediaLink={gif} />
          </figcaption>
        </figure>
      </section>
      <ArticleText text={story} />
      <section
        aria-labelledby="project-tech"
        className="my-14 border-y border-rule py-10 text-center md:py-12"
      >
        <h2 id="project-tech">{home.technologies}</h2>
        <ul className="mt-9 flex flex-wrap justify-center gap-y-7 text-sm text-action md:text-base 2xl:text-lg">
          {technologies.map((tech) => {
            const item = technologyIcons.get(tech);
            return (
              <li
                key={tech}
                className="flex w-1/2 flex-col items-center gap-3 wrap-anywhere sm:w-auto sm:flex-1"
              >
                {item && (
                  <img
                    src={`/icons/${item.icon}.svg`}
                    alt=""
                    width={42}
                    height={42}
                    loading="lazy"
                    className={`size-8.5 md:size-10.5 ${"monochrome" in item ? "brightness-0 invert-90" : ""}`}
                  />
                )}
                {tech}
              </li>
            );
          })}
        </ul>
      </section>
      <ArticleText text={result} />
      {(site || repository) && (
        <section aria-labelledby="project-access" className="mt-14 text-center">
          <h2 id="project-access">{internal.access}</h2>
          <div className="mt-6 flex flex-col items-center gap-5">
            <a className="cta min-h-14 px-8 text-base md:text-lg" href={site ?? repository}>
              {site ? siteLabel : internal.repository}
            </a>
            {site && repository && (
              <a className="text-title underline-offset-4 hover:underline" href={repository}>
                {internal.repository}
              </a>
            )}
          </div>
        </section>
      )}
      <nav
        aria-label={internal.projectNavigation}
        className="mt-16 flex flex-wrap justify-between gap-5 border-t border-rule pt-8 text-action"
      >
        <a href="/#projetos" className="py-3 hover:text-title">
          <span aria-hidden="true">← </span>
          {internal.backProjects}
        </a>
        {next && (
          <Link to={`/projetos/${next.slug}`} className="py-3 hover:text-title">
            {internal.nextProject}
            <span aria-hidden="true"> →</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
