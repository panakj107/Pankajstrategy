"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { career } from "@/content/career";
import { Reveal } from "../motion/Reveal";

const spineEntries = career.filter((c) => c.thread === "spine");

export function CareerTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref}>
      <div className="hidden sm:block">
        <div className="relative h-px w-full bg-line-strong">
          <motion.div className="absolute inset-y-0 left-0 bg-navy" style={{ width: fill }} />
        </div>
        <div className="mt-4 flex justify-between">
          {spineEntries.map((entry) => (
            <div key={entry.org + entry.role} className="w-0 flex-1 px-1 text-center first:text-left last:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                {entry.years.split(" ")[0]}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ol className="mt-12 flex flex-col">
        {career.map((entry) => (
          <Reveal key={entry.org + entry.role} as="li">
            <div
              className={`grid grid-cols-1 gap-3 border-t border-line py-8 sm:grid-cols-[160px_1fr] sm:gap-8 ${
                entry.thread === "community" ? "border-l-2 border-l-ochre pl-4 sm:pl-6" : ""
              }`}
            >
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink-faint">
                  {entry.years}
                </p>
                <p className="mt-2 font-serif text-xl text-ink">{entry.org}</p>
                <p className="text-sm text-ink-soft">{entry.role}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
                  {entry.phase}
                  {entry.thread === "community" && " · parallel thread"}
                </p>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                  {entry.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
