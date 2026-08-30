import { contact, person } from "@/content/site";
import { Reveal } from "../motion/Reveal";
import { Eyebrow } from "./Eyebrow";

export function ContactCta() {
  return (
    <Reveal className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Eyebrow className="mb-5">Get in touch</Eyebrow>
        <h2 className="max-w-xl font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {contact.heading}
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">{contact.body}</p>
      </div>
      <a
        href={`mailto:${person.email}`}
        className="shrink-0 border border-ink px-6 py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        {person.email}
      </a>
    </Reveal>
  );
}
