import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCta } from "@/components/ui/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { RevealHeadline } from "@/components/motion/RevealHeadline";
import { CareerTimeline } from "@/components/career/CareerTimeline";
import { philosophy, person } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pankaj Kumar's career from engineering and research through design strategy, financial-services transformation, design leadership and agentic AI.",
};

const bio = [
  "I build and lead design teams that turn business complexity into products and practices people can act on. My work sits between human-centred design, business strategy and emerging technology — leading distributed UX teams, partnering with sales and client leadership, and helping organisations move design from execution to a strategic growth lever.",
  "Much of that work starts before a solution exists: shaping design-led proposals and RFP strategy, and running the discovery workshops that turn ambiguity into a problem worth solving. More recently, that's extended into AI-led design and agentic platforms — building the frameworks that let intelligent systems collaborate with people rather than simply serve them.",
  "What stays constant is a focus on design maturity: strong teams, scalable practices, and outcomes that hold up in front of a business audience, not just a design one.",
];

const craft = [
  {
    heading: "Focus areas",
    items: ["Workshop facilitation", "Prototyping", "User experience writing", "Service design"],
  },
  {
    heading: "Certifications",
    items: [
      "Service Design for the Real World",
      "Futures Thinking",
      "UX Writing",
      "UX Fundamentals for Product Design",
    ],
  },
  {
    heading: "Languages",
    items: ["English — full professional", "Hindi — full professional", "French — elementary"],
  },
];

const proofPoints = [
  {
    org: "BYJU'S",
    role: "Senior Design Researcher, 2021",
    body: "Led research on the Disney BYJU'S K3 app and cut workbook drop-offs by roughly 28%, while shaping the Early Learning app's research ahead of its North America launch.",
  },
  {
    org: "MIT Media Lab",
    role: "Design Researcher, 2017",
    body: "Mapped the OPD patient journey at AIIMS Delhi, identifying wearable-based automation opportunities for 12,000+ daily patients, alongside research into farmer wellbeing in Maharashtra.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow className="mb-6">About</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl leading-[1.12] text-ink sm:text-5xl">
            <RevealHeadline lines={[person.name]} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-faint">
              {person.role} · {person.location}
            </p>
          </Reveal>
          <div className="mt-10 flex max-w-2xl flex-col gap-5">
            {bio.map((p) => (
              <Reveal key={p}>
                <p className="text-lg leading-relaxed text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Philosophy" heading={philosophy.heading} />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          {philosophy.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08}>
              <p className="font-serif text-xl text-ink">{point.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{point.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Career"
          heading="From engineering to agentic AI"
          body="Nine roles, one community thread, and a consistent move upstream — from building things, to researching people, to leading the practices that connect the two."
        />
        <div className="mt-14">
          <CareerTimeline />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Range" heading="Depth in research, not only in leadership" />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          {proofPoints.map((p, i) => (
            <Reveal key={p.org} delay={i * 0.08}>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                {p.org} · {p.role}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Education & practice"
          heading="Design Management, engineered foundations"
        />
        <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          <Reveal>
            <p className="font-serif text-xl text-ink">National Institute of Design</p>
            <p className="mt-2 text-sm text-ink-soft">Master of Design, Strategic Design Management</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="font-serif text-xl text-ink">Krishna Institute of Engineering & Technology</p>
            <p className="mt-2 text-sm text-ink-soft">
              Bachelor of Technology, Electrical and Electronics Engineering
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          {craft.map((group, i) => (
            <Reveal key={group.heading} delay={i * 0.08}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                {group.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <ContactCta />
      </Section>
    </>
  );
}
