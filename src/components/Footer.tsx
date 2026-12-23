import { contactLinks } from "../data/site";
import { channels, name } from "../locales/pt-BR";

export function Footer() {
  return (
    <footer className="mx-auto max-w-site px-5">
      <div className="flex flex-col items-center justify-between gap-5 border-t border-rule py-9 text-[0.9375rem] md:flex-row md:py-12 md:text-base">
        <span className="text-action">{name}</span>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-x-8">
          {channels.map(({ id, label }) => (
            <li key={id}>
              <a
                className="inline-block py-1 text-action transition-colors duration-180 hover:text-title hover:underline"
                href={contactLinks[id]}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
