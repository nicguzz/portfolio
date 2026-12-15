"use client";

import { motion } from "motion/react";
import { projects } from "@/lib/content";
import { Reveal, RevealItem, SectionLabel, ease } from "./Reveal";

// Fixed values for the decorative mini dashboard (no Math.random: prerendered).
const BARS = [38, 52, 44, 61, 48, 70, 57, 66, 50, 74, 62, 80];

/** Abstract preview of a bill dashboard: bars grow in, totals fade up. */
function DashboardPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-line bg-bg p-5 md:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
          Monthly spending
        </span>
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {["Unpaid", "Overdue", "This month"].map((label, i) => (
          <motion.div
            key={label}
            className="rounded-lg border border-line px-3 py-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.1 }}
          >
            <div className="text-[10px] text-subtle">{label}</div>
            <div className={`mt-2 h-2 rounded-full ${i === 1 ? "w-1/3 bg-accent/70" : "w-2/3 bg-muted/40"}`} />
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex h-32 items-end gap-1.5 md:h-40">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            className={`flex-1 origin-bottom rounded-t-sm ${i === BARS.length - 1 ? "bg-accent" : "bg-muted/25"}`}
            style={{ height: `${h}%` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.3 + i * 0.05 }}
          />
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04" label="Projects" />

        {projects.map((project) => (
          <article
            key={project.name}
            className="grid gap-10 rounded-2xl border border-line bg-bg-elevated/40 p-6 md:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
          >
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {project.status}
                </span>
                <h3 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {project.name} ↗
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="mt-3 text-lg text-muted">{project.tagline}</p>
              </Reveal>

              <div className="mt-10 space-y-8">
                <Reveal delay={0.1}>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">The problem</h4>
                  <p className="mt-3 leading-relaxed text-muted">{project.problem}</p>
                </Reveal>
                <Reveal delay={0.15}>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    Why I use it every day
                  </h4>
                  <p className="mt-3 leading-relaxed text-muted">{project.daily}</p>
                </Reveal>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <Reveal delay={0.1}>
                <DashboardPreview />
              </Reveal>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Product decisions
                </h4>
                <ul className="mt-4 space-y-3">
                  {project.decisions.map((d, i) => (
                    <RevealItem
                      key={d}
                      delay={0.05 * i}
                      y={12}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-[0.6em] h-px w-3 shrink-0 bg-subtle" />
                      <span>{d}</span>
                    </RevealItem>
                  ))}
                </ul>
              </div>

              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
