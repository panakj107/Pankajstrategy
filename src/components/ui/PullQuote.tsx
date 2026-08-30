import { Reveal } from "../motion/Reveal";

export function PullQuote({ quote, cite }: { quote: string; cite?: string }) {
  return (
    <Reveal>
      <blockquote className="max-w-3xl font-serif text-2xl italic leading-snug text-ink sm:text-3xl">
        “{quote}”
      </blockquote>
      {cite && (
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {cite}
        </p>
      )}
    </Reveal>
  );
}
