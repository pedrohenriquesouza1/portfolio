import { useState } from "react";
import { useParams } from "react-router";
import { ArticleText } from "../components/ArticleText";
import { ProjectVideo } from "../components/ProjectVideo";
import { readProject } from "../data/projectContent";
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

  const { title, summary, year, cover, alt, technologies, demo, site, repository } = project;
  const { description, story, result } = readProject(project);
  const gif = "gif" in demo ? demo.gif : undefined;
  const video = "video" in demo ? demo.video : undefined;

  return (
    <article className="py-16 md:py-24">
      <title>{`${title} · ${name}`}</title>
      <meta name="description" content={summary} />
      <header className="mx-auto max-w-[44rem]">
        <time className="text-sm text-action" dateTime={String(year)}>
          {year}
        </time>
        <h1 className="mt-4 text-display wrap-anywhere">{title}</h1>
        <p className="mt-6 text-[1.0625rem] md:text-xl">{summary}</p>
      </header>
      <section aria-labelledby="demo-title" className="my-14 md:my-20">
        <h2 id="demo-title" className="mx-auto mb-7 max-w-[44rem]">
          {internal.demo}
        </h2>
        <figure>
          {video ? (
            <ProjectVideo key={video} src={video} poster={cover} alt={alt} />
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
          <figcaption id="demo-description" className="mt-5">
            <ArticleText text={description} mediaLink={gif} />
          </figcaption>
        </figure>
      </section>
      <ArticleText text={story} />
      <section
        aria-labelledby="project-tech"
        className="mx-auto my-14 max-w-[44rem] border-y border-rule py-10"
      >
        <h2 id="project-tech">{home.technologies}</h2>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-action">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>
      <ArticleText text={result} />
      {(site || repository) && (
        <section aria-labelledby="project-access" className="mx-auto mt-14 max-w-[44rem]">
          <h2 id="project-access">{internal.access}</h2>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            {site && (
              <a className="cta" href={site}>
                {internal.site}
              </a>
            )}
            {repository && (
              <a className="text-action underline underline-offset-4" href={repository}>
                {internal.repository}
              </a>
            )}
          </div>
        </section>
      )}
    </article>
  );
}
