import { studying, technologies } from "../data/technologies";
import { home } from "../locales/pt-BR";

function TechnologyList({
  items,
  className,
}: {
  items: readonly { name: string; icon: string; monochrome?: boolean }[];
  className: string;
}) {
  return (
    <ul className={`grid gap-y-7 text-center text-[0.8125rem] md:text-base ${className}`}>
      {items.map(({ name, icon, monochrome }) => (
        <li key={icon} className="group flex flex-col items-center gap-3 md:gap-4">
          <img
            src={`/icons/${icon}.svg`}
            alt=""
            width={42}
            height={42}
            loading="lazy"
            className={`size-8.5 transition-transform duration-200 group-hover:-translate-y-0.75 md:size-10.5 ${monochrome ? "brightness-0 invert-90" : ""}`}
          />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function TechnologiesSection() {
  return (
    <section
      id="tecnologias"
      aria-labelledby="tech-title"
      tabIndex={-1}
      className="border-b border-rule py-14 md:py-20"
    >
      <h2 id="tech-title">{home.technologies}</h2>
      <TechnologyList items={technologies} className="mt-9 grid-cols-3 md:mt-14 lg:grid-cols-9" />
      <div className="mt-8 border-t border-rule pt-8 md:mt-14 md:flex md:items-center md:justify-between md:pt-10">
        <div>
          <h3 className="text-lg tracking-tight md:text-xl">{home.studying}</h3>
          <p className="mt-2 md:text-[1.0625rem]">{home.studyTopic}</p>
        </div>
        <TechnologyList
          items={studying}
          className="mt-6 grid-cols-3 md:mt-0 md:w-60 md:grid-cols-2 md:justify-items-end"
        />
      </div>
    </section>
  );
}
