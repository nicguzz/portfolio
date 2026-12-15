"use client";

import { motion, type HTMLMotionProps } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/** Fades and lifts its children into view the first time they scroll in. */
export function Reveal({ delay = 0, y = 24, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Same as Reveal, rendered as an <li> so it can sit directly in a list. */
export function RevealItem({
  delay = 0,
  y = 24,
  children,
  ...rest
}: HTMLMotionProps<"li"> & { delay?: number; y?: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </motion.li>
  );
}

/** Section label, e.g. "01 — About", with a line that draws in. */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-12 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted md:mb-16">
      <span className="text-accent">{index}</span>
      <motion.span
        className="h-px w-12 origin-left bg-line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      />
      <span>{label}</span>
    </div>
  );
}
