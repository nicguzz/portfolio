"use client";

import { motion } from "motion/react";
import { education, languages, productSkills, skills } from "@/lib/content";
import { skillIcons } from "@/lib/skill-icons";
import { RevealItem, SectionLabel, ease } from "./Reveal";

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const cell = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
};

export function Skills() {
  return (
    <section id="skills" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04" label="Skills" />

        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Product</h3>
        <motion.ul
          className="mb-16 flex flex-wrap gap-3"
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {productSkills.map((skill) => (
            <motion.li
              key={skill}
              variants={cell}
              className="rounded-full border border-line px-5 py-2.5 text-sm text-fg transition-colors duration-300 hover:border-accent hover:text-accent md:text-base"
            >
              {skill}
            </motion.li>
          ))}
        </motion.ul>

        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">Engineering</h3>
        <motion.ul
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-4"
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {skills.map((skill) => {
            const icon = skillIcons[skill];
            return (
              <motion.li
                key={skill}
                variants={cell}
                style={{ "--brand": icon?.color ?? "var(--accent)" } as React.CSSProperties}
                className="group relative overflow-hidden bg-bg px-6 py-8 md:py-10"
              >
                {/* Panel that rises on hover, tinted with the brand color */}
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-[color-mix(in_srgb,var(--brand)_7%,var(--bg-elevated))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                <span className="relative flex flex-col gap-5">
                  {icon && (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-7 w-7 fill-subtle transition-[fill,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-110 group-hover:fill-[var(--brand)] md:h-8 md:w-8 [@media(hover:none)]:fill-[var(--brand)]"
                    >
                      <path d={icon.path} />
                    </svg>
                  )}
                  <span className="text-base text-muted transition-colors duration-300 group-hover:text-fg md:text-lg">
                    {skill}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </motion.ul>

        <div className="mt-24 grid gap-16 md:grid-cols-2">
          <div>
            <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">Education</h3>
            <ul className="divide-y divide-line border-y border-line">
              {education.map((e, i) => (
                <RevealItem
                  key={e.title}
                  delay={i * 0.1}
                  className="flex items-baseline justify-between gap-6 py-6"
                >
                  <div>
                    <div className="font-medium">{e.title}</div>
                    <div className="mt-1 text-sm text-muted">
                      {e.school}
                      {e.detail && <span className="text-subtle"> · {e.detail}</span>}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-subtle">{e.year}</span>
                </RevealItem>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">Languages</h3>
            <ul className="space-y-5">
              {languages.map((l, i) => (
                <li key={l.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{l.name}</span>
                    <span className="font-mono text-xs text-subtle">{l.level}</span>
                  </div>
                  <div className="h-px w-full bg-line">
                    <motion.div
                      className="h-px origin-left bg-accent"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease, delay: 0.15 * i }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
