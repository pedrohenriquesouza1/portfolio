import { contactLinks } from "../data/site";
import { home } from "../locales/pt-BR";
import { Arrow } from "./Arrow";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-13 md:py-[6.25rem]">
      <h1 id="hero-title" className="text-display wrap-anywhere">
        <span className="block max-w-[43rem] text-balance">{home.title}</span>
      </h1>
      <p className="mt-6 max-w-[40rem] text-balance text-[1.0625rem] md:mt-8 md:text-xl md:leading-[1.6]">
        {home.description}
      </p>
      <div className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:gap-8 md:mt-9">
        <a href="/#projetos" className="cta transition-colors duration-180">
          {home.viewProjects}
          <Arrow className="rotate-90" />
        </a>
        <a
          href={contactLinks.linkedin}
          className="group inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-medium text-action hover:text-title md:text-base"
        >
          {home.linkedIn}
          <Arrow className="size-5 -rotate-45 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
        </a>
      </div>
    </section>
  );
}
