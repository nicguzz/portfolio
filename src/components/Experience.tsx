"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience } from "@/lib/content";
import { HatchetLogo } from "./HatchetLogo";
import { Reveal, RevealItem, SectionLabel } from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Timeline whose line fills as you scroll; each entry slides in. */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".timeline-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
            },
          },
        );

        // Dots start dim and light up when the fill line reaches them.
        gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => {
          dot.classList.add("is-dim");
          ScrollTrigger.create({
            trigger: dot,
            start: "top 60%",
            onEnter: () => dot.classList.remove("is-dim"),
            onLeaveBack: () => dot.classList.add("is-dim"),
          });
        });
        return () => {
          gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => dot.classList.remove("is-dim"));
        };
      });
    },
    { scope: ref },
  );

  return (
    <section id="experience" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03" label="Experience" />

        <div ref={ref} className="relative">
          {/* Timeline track + fill */}
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(30%+7px)]">
            <div className="timeline-fill h-full w-full origin-top bg-accent" />
          </div>

          <ol className="space-y-24">
            {experience.map((job) => (
              <li key={job.company} className="relative grid gap-6 pl-10 md:grid-cols-[30%_1fr] md:gap-0 md:pl-0">
                <span className="timeline-dot absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-accent bg-accent transition-colors duration-500 md:left-[30%] [&.is-dim]:border-line [&.is-dim]:bg-bg" />

                <Reveal className="md:pr-12">
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {job.url ? (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
                      >
                        {job.logo === "hatchet" ? (
                          <>
                            <HatchetLogo className="h-8 w-auto text-fg md:h-9 transition-opacity group-hover:opacity-80" />
                            <span className="sr-only">{job.company}</span>
                          </>
                        ) : (
                          job.company
                        )}
                        <span className="text-base text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                          ↗
                        </span>
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{job.description}</p>
                </Reveal>

                <div className="md:pl-14">
                  <Reveal delay={0.1} className="space-y-1.5">
                    {job.roles.map((role, i) => (
                      <div key={role.title} className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className={i === 0 ? "font-medium text-accent" : "text-muted"}>
                          {role.title}
                        </span>
                        <span className="font-mono text-xs text-subtle">{role.period}</span>
                      </div>
                    ))}
                  </Reveal>

                  <ul className="mt-8 space-y-4">
                    {job.highlights.map((h, i) => (
                      <RevealItem
                        key={i}
                        delay={0.05 * i}
                        y={16}
                        className="flex gap-4 leading-relaxed text-muted"
                      >
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-subtle" />
                        <span>{h}</span>
                      </RevealItem>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
