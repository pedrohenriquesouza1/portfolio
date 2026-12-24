import { useRef } from "react";
import { contact } from "../locales/pt-BR";
import { Arrow } from "./Arrow";
import { ContactModal } from "./ContactModal";

export function ContactSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <section
      id="contato"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="py-[4.5rem] text-center md:py-24"
    >
      <h2 id="contact-title">{contact.title}</h2>
      <p className="mx-auto mt-5 max-w-[30.625rem] tracking-[-0.008em] md:text-[1.0625rem]">
        {contact.description}
      </p>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        className="cta group mt-7 transition-colors duration-200 md:mt-9"
        onClick={() => dialog.current?.showModal()}
      >
        {contact.open}
        <Arrow className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </button>
      <ContactModal ref={dialog} onClose={() => trigger.current?.focus({ preventScroll: true })} />
    </section>
  );
}
