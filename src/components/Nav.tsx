"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { navLinks, profile } from "@/lib/content";
import { ease } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";

/** Fixed top bar that hides while scrolling down and returns on scroll up. */
export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
    setScrolled(y > 24);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -80 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease }}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 py-5 transition-colors duration-500 md:px-10 ${
          scrolled ? "bg-bg/70 backdrop-blur-md" : ""
        }`}
      >
        <a
          href="#top"
          className="font-mono text-sm tracking-tight text-fg"
          aria-label="Back to top"
        >
          NG<span className="text-accent">.</span>
        </a>
        <ul className="flex items-center gap-5 text-sm text-muted md:gap-8">
          {navLinks.map((link) => (
            <li key={link.href} className="hidden md:block">
              <a
                href={link.href}
                className="group relative transition-colors hover:text-fg"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-line px-4 py-1.5 text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Say hi
            </a>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
}
