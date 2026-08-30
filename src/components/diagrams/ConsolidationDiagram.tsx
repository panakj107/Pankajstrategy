"use client";

import { motion } from "framer-motion";
import { DiagramFrame, drawVariants, popVariants, svgViewport } from "./DiagramFrame";

const topNodes: number[] = [60, 150, 240, 330, 420];
const hub = { x: 240, y: 260 };

export function ConsolidationDiagram({ className = "" }: { className?: string }) {
  return (
    <DiagramFrame
      label="Diagram: five separate systems converging into one unified system"
      caption="Five systems → one experience"
      className={className}
    >
      <svg viewBox="0 0 480 320" className="h-auto w-full" aria-hidden="true">
        {topNodes.map((x, i) => (
          <motion.line
            key={i}
            x1={x}
            y1={62}
            x2={hub.x}
            y2={hub.y - 26}
            stroke="var(--color-ink-soft)"
            strokeWidth={1.1}
            custom={i}
            variants={drawVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        {topNodes.map((x, i) => (
          <motion.rect
            key={i}
            x={x - 16}
            y={38}
            width={32}
            height={32}
            rx={3}
            fill="var(--color-paper)"
            stroke="var(--color-ink)"
            strokeWidth={1.2}
            custom={i}
            variants={popVariants}
            initial="hidden"
            whileInView="show"
            viewport={svgViewport}
          />
        ))}
        <motion.circle
          cx={hub.x}
          cy={hub.y}
          r={30}
          fill="var(--color-navy)"
          custom={6}
          variants={popVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
        <motion.rect
          x={hub.x - 12}
          y={hub.y - 12}
          width={24}
          height={24}
          rx={2}
          fill="var(--color-paper)"
          custom={7}
          variants={popVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
      </svg>
    </DiagramFrame>
  );
}
