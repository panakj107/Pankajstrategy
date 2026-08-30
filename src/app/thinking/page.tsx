import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ContactCta } from "@/components/ui/ContactCta";
import { Reveal } from "@/components/motion/Reveal";
import { RevealHeadline } from "@/components/motion/RevealHeadline";
import { thinking } from "@/content/thinking";

export const metadata: Metadata = {
  title: "Thinking",
  description:
    "Short points of view on design leadership, service design, AI experience design and community-building, from Pankaj Kumar.",
};

export default function ThinkingPage() {
  return (
    <>
      <section className="pb-16 pt-16 sm:pb-20 sm:pt-24">
        <Container>
          <Eyebrow className="mb-6">Thinking</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl leading-[1.12] text-ink sm:text-5xl">
            <RevealHeadline lines={["A few things I keep", "coming back to."]} />
          </h1>
        </Container>
      </section>

      <Section>
        <div className="flex flex-col border-t border-line">
          {thinking.map((piece) => (
            <Reveal
              key={piece.index}
              className="grid grid-cols-1 gap-4 border-b border-line py-12 sm:grid-cols-[100px_1fr] sm:gap-10"
            >
              <div>
                <span className="font-mono text-sm text-ink-faint">{piece.index}</span>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                  {piece.tag}
                </p>
              </div>
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
                  {piece.title}
                </h2>
                <div className="mt-4 flex flex-col gap-4">
                  {piece.body.map((p) => (
                    <p key={p} className="text-base leading-relaxed text-ink-soft">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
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
