import { proofStrip } from "@/content/site";
import { Reveal } from "../motion/Reveal";

export function ProofStrip() {
  return (
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {proofStrip.map((item, i) => (
        <Reveal
          key={item.label}
          delay={i * 0.08}
          className={`lg:px-8 ${i === 0 ? "lg:pl-0" : ""} ${
            i < proofStrip.length - 1 ? "lg:border-r lg:border-line" : ""
          }`}
        >
          <p className="font-serif text-4xl text-ink sm:text-5xl">{item.stat}</p>
          <p className="mt-3 text-sm leading-snug text-ink">{item.label}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
            {item.detail}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
