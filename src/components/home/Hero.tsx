import { Container } from "../layout/Container";
import { Eyebrow } from "../ui/Eyebrow";
import { RevealHeadline } from "../motion/RevealHeadline";
import { Reveal } from "../motion/Reveal";
import { NetworkDiagram } from "../diagrams/NetworkDiagram";
import { positioning } from "@/content/site";

export function Hero() {
  return (
    <section className="pb-20 pt-16 sm:pb-28 sm:pt-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <Eyebrow className="mb-6">{positioning.eyebrow}</Eyebrow>
            <h1 className="max-w-3xl font-serif text-[2.1rem] leading-[1.12] text-ink sm:text-[2.9rem] lg:text-[3.4rem]">
              <RevealHeadline
                lines={[
                  "I turn organisational complexity",
                  "into design that businesses",
                  "can act on.",
                ]}
              />
            </h1>
            <Reveal delay={0.5}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
                {positioning.sub}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.6} className="hidden lg:block">
            <NetworkDiagram />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
