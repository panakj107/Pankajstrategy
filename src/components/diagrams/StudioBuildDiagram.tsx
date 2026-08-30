"use client";

import { motion } from "framer-motion";
import { DiagramFrame, drawVariants, popVariants, svgViewport } from "./DiagramFrame";

const seed = { x: 240, y: 44 };
const level1: [number, number][] = [
  [150, 130],
  [330, 130],
];
const level2: [number, number][] = [
  [90, 220],
  [210, 220],
  [270, 220],
  [390, 220],
];

export function StudioBuildDiagram({ className = "" }: { className?: string }) {
  return (
    <DiagramFrame
      label="Diagram: one node branching into a small structured team, representing a design studio built from zero"
      caption="One studio, built from zero"
      className={className}
    >
      <svg viewBox="0 0 480 300" className="h-auto w-full" aria-hidden="true">
        {level1.map((n, i) => (
          <motion.line
            key={i}
            x1={seed.x}
            y1={seed.y}
            x2={n[0]}
            y2={n[1]}
            stroke="var(--color-ink)"
            strokeWidth={1.1}
            custom={i}
            variants={drawVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        {level2.map((n, i) => {
          const parent = level1[i < 2 ? 0 : 1];
          return (
            <motion.line
              key={i}
              x1={parent[0]}
              y1={parent[1]}
              x2={n[0]}
              y2={n[1]}
              stroke="var(--color-ink-soft)"
              strokeWidth={1}
              custom={2 + i}
              variants={drawVariants}
              initial="hidden"
              whileInView="show"
              viewport={svgViewport}
            />
          );
        })}

        {level2.map((n, i) => (
          <motion.circle
            key={i}
            cx={n[0]}
            cy={n[1]}
            r={9}
            fill="var(--color-paper)"
            stroke="var(--color-ink-soft)"
            strokeWidth={1.1}
            custom={6 + i}
            variants={popVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        {level1.map((n, i) => (
          <motion.circle
            key={i}
            cx={n[0]}
            cy={n[1]}
            r={11}
            fill="var(--color-paper)"
            stroke="var(--color-ink)"
            strokeWidth={1.2}
            custom={10 + i}
            variants={popVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        <motion.circle
          cx={seed.x}
          cy={seed.y}
          r={13}
          fill="var(--color-navy)"
          custom={12}
          variants={popVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
      </svg>
    </DiagramFrame>
  );
}
