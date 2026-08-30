import { Eyebrow } from "./Eyebrow";
import { Reveal } from "../motion/Reveal";

export function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "left",
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="max-w-2xl font-serif text-3xl leading-[1.15] text-ink sm:text-4xl">
        {heading}
      </h2>
      {body && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed text-ink-soft ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}
