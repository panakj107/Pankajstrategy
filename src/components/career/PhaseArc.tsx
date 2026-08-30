import Link from "next/link";
import { Reveal } from "../motion/Reveal";

const arc = [
  "Engineering",
  "Research",
  "Strategy",
  "Financial services",
  "Design leadership",
  "AI & agentic",
];

export function PhaseArc() {
  return (
    <div>
      <Reveal>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3 font-serif text-xl text-ink sm:text-2xl">
          {arc.map((step, i) => (
            <span key={step} className="flex items-center gap-3">
              <span>{step}</span>
              {i < arc.length - 1 && (
                <span aria-hidden className="text-ink-faint">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          Sapro Robotics, 2012 → Coforge, Present
        </p>
        <Link
          href="/about"
          className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
        >
          See the full career →
        </Link>
      </Reveal>
    </div>
  );
}
