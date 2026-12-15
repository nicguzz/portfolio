"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/lib/content";
import { DataLine, lastPoint } from "./DataLine";
import { DocumentIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { ease } from "./Reveal";

/** Splits a word into letters that rise out of a mask one after another. */
function SplitWord({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <span className="sr-only">{text}</span>
      {Array.from(text).map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.035 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const chartY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pb-40 pt-32 md:px-10 short:pb-28 short:pt-24"
    >
      {/* Soft accent glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
          <motion.div
            className="mb-8 inline-flex items-center gap-2.5 short:mb-4 rounded-full border border-line bg-bg-elevated/60 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.location} · {profile.availability}
          </motion.div>

          <h1 className="text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] short:text-[clamp(2.5rem,7vw,4.5rem)]">
            <SplitWord text={profile.firstName} delay={0.2} />
            <br />
            <span className="text-muted">
              <SplitWord text={profile.lastName} delay={0.45} />
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl short:mt-4 short:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
          >
            <span className="text-fg">{profile.role}.</span> {profile.tagline}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4 short:mt-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.05 }}
          >
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              See my work
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-accent"
            >
              <LinkedInIcon />
              LinkedIn
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-accent"
            >
              <GitHubIcon />
              GitHub
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-accent"
            >
              <DocumentIcon />
              CV
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: photoY }}
          className="relative order-first ml-4 mt-4 w-28 md:order-none md:m-0 md:w-72 lg:w-80 short:md:w-44"
          initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease, delay: 0.4 }}
        >
          {/* Rotating dashed ring */}
          <motion.div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full border border-dashed border-accent/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-line">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, 112px"
              className="object-cover grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0"
            />
          </div>
        </motion.div>
      </div>

      {/* Data line across the bottom of the hero */}
      <motion.div
        style={{ y: chartY }}
        className="pointer-events-none absolute inset-x-0 bottom-16 z-0 h-32 md:h-56 short:bottom-4 short:h-20 short:md:h-24"
      >
        <DataLine delay={0.8} />
        <motion.span
          aria-hidden="true"
          className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_4px_var(--accent)]"
          style={lastPoint}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: [0, 1.6, 1] }}
          transition={{ duration: 0.6, delay: 2.9 }}
        />
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 short:hidden flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-subtle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        Scroll
        <span className="relative h-8 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-fg"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
