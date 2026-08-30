import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CaseStudyIndexItem } from "@/components/ui/CaseStudyIndexItem";
import { RevealHeadline } from "@/components/motion/RevealHeadline";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Flagship case studies in design leadership: agentic AI, enterprise experience architecture, and building design organisations inside global banks.",
};

export default function WorkPage() {
  return (
    <>
      <section className="pb-16 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow className="mb-6">Selected work</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl leading-[1.12] text-ink sm:text-5xl">
            <RevealHeadline lines={["Four engagements.", "One question each time:", "what does this organisation need to be true?"]} />
          </h1>
        </Container>
      </section>

      <Section>
        <div className="border-t border-line">
          {caseStudies.map((study, i) => (
            <CaseStudyIndexItem key={study.slug} study={study} delay={i * 0.05} />
          ))}
        </div>
      </Section>
    </>
  );
}
