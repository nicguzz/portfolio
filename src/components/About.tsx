"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, stats } from "@/lib/content";
import { Reveal, SectionLabel } from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Profile paragraph whose words light up as you scroll past them. */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const words = profile.summary.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".about-word",
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 75%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section id="about" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01" label="About" />
        <div ref={ref}>
          <p className="max-w-4xl text-2xl font-medium leading-snug tracking-tight md:text-4xl md:leading-tight">
            {words.map((word, i) => (
              <span key={i} className="about-word">
                {word}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="bg-bg p-8">
              <div className="text-3xl font-semibold tracking-tight md:text-4xl">{s.value}</div>
              <div className="mt-2 text-sm text-muted">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
