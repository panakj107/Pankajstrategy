import { ReactNode } from "react";

export function DiagramFrame({
  children,
  label,
  caption,
  className = "",
}: {
  children: ReactNode;
  label: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div role="img" aria-label={label} className="text-ink">
        {children}
      </div>
      {caption && (
        <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export const drawVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.9, delay: i * 0.1, ease: [0.65, 0, 0.35, 1] as const },
  }),
};

export const popVariants = {
  hidden: { scale: 0, opacity: 0 },
  show: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: { duration: 0.45, delay: i * 0.1 + 0.25, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const svgViewport = { once: true, margin: "-60px" } as const;
