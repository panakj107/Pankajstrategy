"use client";

import { motion, useReducedMotion } from "framer-motion";

export function RevealHeadline({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.11, delayChildren: 0.1 },
    },
  };

  const line = {
    hidden: { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </span>
    );
  }

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {lines.map((l) => (
        <span key={l} className="block overflow-hidden">
          <motion.span variants={line} className="block">
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
