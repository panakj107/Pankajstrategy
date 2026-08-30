import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PullQuote } from "@/components/ui/PullQuote";
import { CaseStudyIndexItem } from "@/components/ui/CaseStudyIndexItem";
import { CredibilityStrip } from "@/components/ui/CredibilityStrip";
import { AgenticLoopDiagram } from "@/components/diagrams/AgenticLoopDiagram";
import { PhaseArc } from "@/components/career/PhaseArc";
import { ContactCta } from "@/components/ui/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { caseStudies } from "@/content/case-studies";
import { aiPhilosophy, philosophy, person } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />

      <Section>
        <ProofStrip />
      </Section>

      <Section>
        <PullQuote quote={philosophy.quote} cite={`${person.name}, ${person.role}`} />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Selected work"
          heading="Leadership evidence, not a project gallery"
          body="Four engagements that show how organisational complexity gets turned into design strategy — chosen for what they prove, not for volume."
        />
        <div className="mt-14 border-t border-line">
          {caseStudies.map((study, i) => (
            <CaseStudyIndexItem key={study.slug} study={study} delay={i * 0.05} />
          ))}
        </div>
      </Section>

      <Section>
        <CredibilityStrip />
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Eyebrow className="mb-5">AI & the future of experience</Eyebrow>
            <h2 className="max-w-xl font-serif text-3xl leading-[1.15] text-ink sm:text-4xl">
              {aiPhilosophy.heading}
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {aiPhilosophy.body.map((p) => (
                <Reveal key={p}>
                  <p className="max-w-xl text-base leading-relaxed text-ink-soft">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <Link
                href="/work/forge-x"
                className="mt-8 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
              >
                Read the Forge-X case study →
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <AgenticLoopDiagram />
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Career"
          heading="Fourteen years, one throughline"
          body="Not a job-title list — a progression from building systems, to understanding people, to leading the practices that connect the two."
        />
        <div className="mt-12">
          <PhaseArc />
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <Eyebrow className="mb-5">Community & thinking</Eyebrow>
            <h2 className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              Co-founder and host of Service Design Drinks India — the country&rsquo;s largest
              service-design community.
            </h2>
          </div>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-base leading-relaxed text-ink-soft">
              Six years of talks, panels and practice-sharing across corporate events and design
              institutions, alongside short-form thinking on design leadership, service design
              and AI experience.
            </p>
            <Link
              href="/thinking"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              Read the thinking →
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section>
        <ContactCta />
      </Section>
    </>
  );
}
