import { home } from "../locales/pt-BR";
import { Arrow } from "./Arrow";

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      tabIndex={-1}
      className="flex flex-col justify-between gap-3 border-y border-rule py-6 md:flex-row md:items-center md:gap-8 md:py-11"
    >
      <p className="md:text-[1.0625rem]">{home.about}</p>
      <h2
        id="about-title"
        className="inline-flex shrink-0 items-center gap-3 text-[0.9375rem] font-medium tracking-normal text-action md:text-base"
      >
        {home.aboutLabel}
        <Arrow className="size-5" />
      </h2>
    </section>
  );
}
