import { credibility } from "@/content/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "../motion/Reveal";

export function CredibilityStrip() {
  return (
    <div>
      <SectionHeading eyebrow="Enterprise & Financial Services" heading={credibility.heading} body={credibility.body} />

      <div className="mt-14 grid gap-0 border-t border-line sm:grid-cols-2">
        {credibility.organisations.map((org, i) => (
          <Reveal
            key={org.name}
            delay={i * 0.08}
            className={`border-b border-line py-10 pr-8 sm:py-12 ${
              i === 0 ? "sm:border-r sm:border-line" : "sm:pl-10"
            }`}
          >
            <p className="font-serif text-3xl text-ink sm:text-4xl">{org.name}</p>
            <p className="mt-2 text-sm text-ink-soft">{org.detail}</p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              {org.domains.map((d) => (
                <li key={d} className="border-b border-line-strong pb-0.5">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
