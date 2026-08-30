"use client";

import { motion } from "framer-motion";
import { DiagramFrame, drawVariants, svgViewport } from "./DiagramFrame";

const nodes = {
  human: { x: 100, y: 230, label: "Human" },
  ai: { x: 270, y: 54, label: "AI" },
  system: { x: 440, y: 230, label: "System" },
};

export function AgenticLoopDiagram({ className = "" }: { className?: string }) {
  return (
    <DiagramFrame
      label="Diagram: a continuous loop connecting a human, an AI system, and an enterprise system, showing the AI as an active participant in the workflow"
      caption="Human ↔ AI ↔ system"
      className={className}
    >
      <svg viewBox="0 0 480 280" className="h-auto w-full" aria-hidden="true">
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-ink-soft)" />
          </marker>
        </defs>

        <motion.path
          d={`M${nodes.human.x + 14},${nodes.human.y - 16} Q ${(nodes.human.x + nodes.ai.x) / 2 - 30},${(nodes.human.y + nodes.ai.y) / 2} ${nodes.ai.x - 18},${nodes.ai.y + 14}`}
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth={1.1}
          markerEnd="url(#arrow)"
          custom={0}
          variants={drawVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
        <motion.path
          d={`M${nodes.ai.x + 18},${nodes.ai.y + 14} Q ${(nodes.ai.x + nodes.system.x) / 2 + 30},${(nodes.ai.y + nodes.system.y) / 2} ${nodes.system.x - 14},${nodes.system.y - 16}`}
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth={1.1}
          markerEnd="url(#arrow)"
          custom={1}
          variants={drawVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />
        <motion.path
          d={`M${nodes.system.x - 20},${nodes.system.y + 6} Q ${(nodes.system.x + nodes.human.x) / 2},${nodes.human.y + 60} ${nodes.human.x + 20},${nodes.human.y + 6}`}
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth={1.1}
          markerEnd="url(#arrow)"
          custom={2}
          variants={drawVariants}
          initial="hidden"
          whileInView="show"
          viewport={svgViewport}
        />

        <circle cx={nodes.human.x} cy={nodes.human.y} r={16} fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth={1.2} />
        <circle cx={nodes.system.x} cy={nodes.system.y} r={16} fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth={1.2} />
        <circle cx={nodes.ai.x} cy={nodes.ai.y} r={18} fill="var(--color-ochre)" />

        <text x={nodes.human.x} y={nodes.human.y + 34} textAnchor="middle" className="fill-ink-faint font-mono text-[10px] uppercase tracking-[0.12em]">
          {nodes.human.label}
        </text>
        <text x={nodes.system.x} y={nodes.system.y + 34} textAnchor="middle" className="fill-ink-faint font-mono text-[10px] uppercase tracking-[0.12em]">
          {nodes.system.label}
        </text>
        <text x={nodes.ai.x} y={nodes.ai.y - 28} textAnchor="middle" className="fill-ink-faint font-mono text-[10px] uppercase tracking-[0.12em]">
          {nodes.ai.label}
        </text>
      </svg>
    </DiagramFrame>
  );
}
