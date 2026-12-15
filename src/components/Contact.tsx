"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { contactHeadline, profile } from "@/lib/content";
import { DocumentIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { Reveal, SectionLabel, ease } from "./Reveal";

/** A button that drifts toward the cursor while hovered. */
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-32 md:px-10 md:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionLabel index="06" label="Contact" />

        <h2 className="text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {contactHeadline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === 2 ? "text-muted" : ""}`}
                initial={{ y: "105%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <Reveal delay={0.3} className="mt-14 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 rounded-full bg-fg px-8 py-4 text-base font-medium text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              {profile.email}
              <span aria-hidden="true">→</span>
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={copyEmail}
            className="relative rounded-full border border-line px-6 py-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
            aria-live="polite"
          >
            <motion.span
              key={copied ? "copied" : "copy"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="inline-block"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </motion.span>
          </button>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <LinkedInIcon className="h-4 w-4 transition-colors group-hover:text-accent" />
            LinkedIn
            <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <GitHubIcon className="h-4 w-4 transition-colors group-hover:text-accent" />
            GitHub
            <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>

          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
          >
            <DocumentIcon className="h-4 w-4 transition-colors group-hover:text-accent" />
            View CV
            <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </Reveal>

        <Reveal delay={0.4} className="mt-10 text-sm text-muted">
          Based in {profile.location}. {profile.availability}.
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-5 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs text-subtle">
        <span>© 2026 {profile.name}</span>
        <div className="flex flex-wrap items-center gap-x-6">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub ↗
          </a>
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-accent"
          >
            <DocumentIcon className="h-3.5 w-3.5" />
            CV ↗
          </a>
          <a href="#top" className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
