import { useRef, useState } from "react";
import { Link } from "react-router";
import { name, navigation } from "../locales/pt-BR";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="mx-auto max-w-site px-5">
      <div
        className="relative flex min-h-18 flex-wrap items-center justify-between border-b border-rule font-medium md:min-h-24"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link to="/" className="text-title md:text-lg" onClick={() => setOpen(false)}>
          {name}.
        </Link>
        <button
          type="button"
          ref={toggle}
          className="menu-toggle -mr-2 grid size-11 place-items-center text-title md:hidden"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? navigation.close : navigation.open}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d={open ? "M4 4l16 16M20 4 4 20" : "M1 5h22M1 12h22M1 19h22"} />
          </svg>
        </button>
        <nav
          id="navigation"
          data-open={open}
          aria-label={navigation.label}
          className="flex flex-col text-[0.9375rem] text-action max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-10 max-md:border-y max-md:border-rule max-md:bg-canvas max-md:py-3 md:flex-row md:gap-10 md:text-base"
        >
          {navigation.links.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              className="py-2.5 transition-colors duration-180 hover:text-title"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
