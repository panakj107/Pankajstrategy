import Link from "next/link";
import { CaseStudy } from "@/content/types";
import { diagramRegistry } from "@/components/diagrams";
import { Reveal } from "../motion/Reveal";

export function CaseStudyIndexItem({ study, delay = 0 }: { study: CaseStudy; delay?: number }) {
  const Diagram = diagramRegistry[study.diagram];

  return (
    <Reveal delay={delay} className="group border-b border-line">
      <Link
        href={`/work/${study.slug}`}
        className="grid grid-cols-1 items-center gap-8 py-10 sm:grid-cols-[64px_1fr_180px] sm:py-14 lg:grid-cols-[80px_1fr_220px]"
      >
        <span className="font-mono text-sm text-ink-faint">{study.index}</span>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            {study.org} · {study.years}
          </p>
          <h3 className="mt-3 max-w-xl font-serif text-2xl leading-snug text-ink transition-colors group-hover:text-navy sm:text-3xl">
            {study.title}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">{study.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-ink">
            Read the case study
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>

        <div className="hidden opacity-80 transition-opacity group-hover:opacity-100 sm:block">
          <Diagram />
        </div>
      </Link>
    </Reveal>
  );
}
