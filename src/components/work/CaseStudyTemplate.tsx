import Link from "next/link";
import { CaseStudy } from "@/content/types";
import { diagramRegistry } from "@/components/diagrams";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { RevealHeadline } from "@/components/motion/RevealHeadline";
import { caseStudies } from "@/content/case-studies";

const sectionOrder: (keyof CaseStudy["sections"])[] = [
  "context",
  "complexity",
  "challenge",
  "strategy",
  "role",
  "approach",
  "outcome",
];

export function CaseStudyTemplate({ study }: { study: CaseStudy }) {
  const Diagram = diagramRegistry[study.diagram];
  const currentIndex = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <>
      <section className="pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Link
            href="/work"
            className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink-soft hover:text-ink"
          >
            ← All work
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_260px] lg:items-start">
            <div>
              <Eyebrow className="mb-5">
                {study.index} · {study.org} · {study.years}
              </Eyebrow>
              <h1 className="max-w-2xl font-serif text-3xl leading-[1.14] text-ink sm:text-4xl lg:text-5xl">
                <RevealHeadline lines={[study.title]} />
              </h1>
              <Reveal delay={0.35}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  {study.summary}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                  {study.role} · {study.domain}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="hidden lg:block">
              <Diagram />
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="block lg:hidden">
        <Container>
          <Reveal className="mb-4">
            <Diagram />
          </Reveal>
        </Container>
      </div>

      <Section>
        <div className="flex flex-col">
          {sectionOrder.map((key) => {
            const s = study.sections[key];
            return (
              <Reveal
                key={key}
                className="grid grid-cols-1 gap-4 border-b border-line py-10 first:border-t sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-12"
              >
                <h2 className="font-serif text-2xl text-ink">{s.heading}</h2>
                <div className="flex flex-col gap-4">
                  {s.body.map((p) => (
                    <p key={p} className="max-w-2xl text-base leading-relaxed text-ink-soft">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <Reveal className="flex flex-col gap-4 border-t border-line pt-14 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              Next case study
            </p>
            <Link
              href={`/work/${next.slug}`}
              className="font-serif text-2xl text-ink transition-colors hover:text-navy sm:text-3xl"
            >
              {next.title} →
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
