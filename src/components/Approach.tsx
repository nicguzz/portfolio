"use client";

import { motion } from "motion/react";
import { approach } from "@/lib/content";
import { SectionLabel, ease } from "./Reveal";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** "How I work": four product pillars, each with a real example. */
export function Approach() {
  return (
    <section id="approach" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02" label="Approach" />

        <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          Not just code. <span className="text-muted">I own the product from problem to release.</span>
        </h2>

        <motion.ol
          className="relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-4"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {approach.map((step, i) => (
            <motion.li
              key={step.title}
              variants={item}
              // Subgrid: every card shares the same 4 row tracks (number, title,
              // body, "In practice"), so the dividers line up across cards.
              className="group relative row-span-4 grid grid-rows-subgrid gap-y-0 bg-bg p-7 md:p-8"
            >
              {/* Progress bar that fills step by step */}
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: 0.4 + i * 0.25 }}
              />
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mb-8 mt-3 leading-relaxed text-muted">{step.body}</p>
              <p className="border-t border-line pt-5 text-sm leading-relaxed text-subtle transition-colors duration-300 group-hover:text-muted">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-accent/80">
                  In practice
                </span>
                {step.proof}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
