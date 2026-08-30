"use client";

import { motion } from "framer-motion";
import { DiagramFrame, drawVariants, popVariants, svgViewport } from "./DiagramFrame";

const tangledNodes: [number, number][] = [
  [42, 62],
  [92, 40],
  [132, 92],
  [58, 122],
  [112, 152],
  [30, 182],
  [150, 202],
  [78, 232],
  [118, 262],
];

const tangledLines: [number, number, number, number][] = [
  [42, 62, 132, 92],
  [92, 40, 58, 122],
  [132, 92, 112, 152],
  [58, 122, 150, 202],
  [30, 182, 118, 262],
  [112, 152, 78, 232],
  [150, 202, 92, 40],
  [42, 62, 78, 232],
  [30, 182, 132, 92],
];

const spokes: [number, number][] = [
  [340, 100],
  [460, 100],
  [340, 220],
  [460, 220],
];

export function NetworkDiagram({ className = "" }: { className?: string }) {
  return (
    <DiagramFrame
      label="Diagram: a tangled cluster of connections on the left resolving into a clean hub-and-spoke structure on the right"
      caption="Complexity → clarity"
      className={className}
    >
      <svg viewBox="0 0 480 320" className="h-auto w-full" aria-hidden="true">
        {tangledLines.map((l, i) => (
          <motion.line
            key={i}
            x1={l[0]}
            y1={l[1]}
            x2={l[2]}
            y2={l[3]}
            stroke="var(--color-ink-faint)"
            strokeWidth={1}
            custom={i}
            variants={drawVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        {tangledNodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n[0]}
            cy={n[1]}
            r={4}
            fill="var(--color-paper)"
            stroke="var(--color-ink-soft)"
            strokeWidth={1.1}
            custom={i}
            variants={popVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}

        <motion.path
          d="M120,150 C 240,90 300,120 398,160"
          fill="none"
          stroke="var(--color-navy)"
          strokeWidth={1}
          strokeDasharray="1 6"
          strokeLinecap="round"
          custom={10}
          variants={drawVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />

        {spokes.map((s, i) => (
          <motion.line
            key={i}
            x1={400}
            y1={160}
            x2={s[0]}
            y2={s[1]}
            stroke="var(--color-ink)"
            strokeWidth={1.1}
            custom={11 + i}
            variants={drawVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        {spokes.map((s, i) => (
          <motion.circle
            key={i}
            cx={s[0]}
            cy={s[1]}
            r={5}
            fill="var(--color-paper)"
            stroke="var(--color-ink)"
            strokeWidth={1.2}
            custom={15 + i}
            variants={popVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        <motion.circle
          cx={400}
          cy={160}
          r={8}
          fill="var(--color-navy)"
          custom={20}
          variants={popVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
      </svg>
    </DiagramFrame>
  );
}
