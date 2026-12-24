import type { KeyboardEvent, Ref } from "react";
import { contactLinks } from "../data/site";
import { channels, contact } from "../locales/pt-BR";
import { Arrow } from "./Arrow";

function containTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
  const first = controls[0],
    last = controls[controls.length - 1];
  if (!first || !last) return;
  const boundary = event.shiftKey ? first : last;
  if (document.activeElement === boundary) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export function ContactModal({
  ref,
  onClose,
}: {
  ref: Ref<HTMLDialogElement>;
  onClose: () => void;
}) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onKeyDown={containTab}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="contact-dialog m-auto max-h-[85dvh] w-[calc(100%-2.5rem)] max-w-md overflow-auto overscroll-contain rounded-xl border border-rule bg-canvas text-action"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="dialog-title" className="text-2xl">
            {contact.title}
          </h2>
          <button
            type="button"
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-md hover:bg-white/10"
            aria-label={contact.close}
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <ul>
          {channels.map(({ id, label, action }) => (
            <li key={id} className="border-t border-rule py-2">
              <a
                href={contactLinks[id]}
                className="group flex min-h-14 flex-wrap items-center justify-between gap-2 py-1"
              >
                <span className="font-medium text-title">{label}</span>
                <span
                  className={`inline-flex items-center gap-1 text-sm font-medium ${id === "linkedin" ? "rounded-md bg-title px-3 py-2 text-canvas group-hover:bg-action" : "group-hover:text-title group-hover:underline"}`}
                >
                  {action}
                  {id !== "email" && (
                    <Arrow className="size-4 -rotate-45 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
