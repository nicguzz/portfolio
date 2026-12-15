"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { navLinks, profile } from "@/lib/content";
import { getLenis, glideTo } from "@/lib/scroll";
import { DocumentIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { ease } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";

/** Two lines that morph into an X. */
function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="relative grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-accent md:hidden"
    >
      <motion.span
        className="absolute h-px w-4 bg-current"
        animate={open ? { y: 0, rotate: 45 } : { y: -3, rotate: 0 }}
        transition={{ duration: 0.4, ease }}
      />
      <motion.span
        className="absolute h-px w-4 bg-current"
        animate={open ? { y: 0, rotate: -45 } : { y: 3, rotate: 0 }}
        transition={{ duration: 0.4, ease }}
      />
    </button>
  );
}

/** Full-screen menu for small screens; links rise in one after another. */
function MobileMenu({ onNavigate }: { onNavigate: (id: string) => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => firstLink.current?.focus({ preventScroll: true }), []);

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 flex flex-col bg-bg/95 px-6 pb-10 pt-28 backdrop-blur-xl md:hidden"
      initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
      exit={{
        clipPath: "circle(0% at calc(100% - 44px) 40px)",
        transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: 0.1 },
      }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
    >
      <nav aria-label="Sections">
        <ul className="space-y-1">
          {navLinks.map((link, i) => (
            <li key={link.href} className="overflow-hidden">
              <motion.a
                ref={i === 0 ? firstLink : undefined}
                href={link.href}
                data-no-glide
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href.slice(1));
                }}
                className="group flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight text-fg outline-none transition-colors focus-visible:text-accent active:text-accent"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                exit={{ y: "110%", transition: { duration: 0.3, ease } }}
                transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                {link.label}
              </motion.a>
            </li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="mt-auto space-y-6 border-t border-line pt-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.5, ease, delay: 0.45 }}
      >
        <a href={`mailto:${profile.email}`} className="block py-2 text-lg text-fg">
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-3 text-sm text-muted">
          {[
            { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
            { href: profile.github, label: "GitHub", Icon: GitHubIcon },
            { href: profile.cv, label: "CV", Icon: DocumentIcon },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4"
            >
              <Icon />
              {label} ↗
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Fixed top bar that hides while scrolling down and returns on scroll up. */
export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
    setScrolled(y > 24);
  });

  // While the menu is open: freeze page scroll, close on Escape, and close
  // automatically if the screen grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.querySelector("button")?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const navigate = (id: string) => {
    getLenis()?.start();
    setOpen(false);
    // Let the menu start closing, then glide to the section.
    requestAnimationFrame(() => glideTo(id));
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? -80 : 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-colors duration-500 md:px-10 md:py-5 ${
            scrolled && !open ? "bg-bg/70 backdrop-blur-md" : ""
          }`}
        >
          <a
            href="#top"
            className="-m-3 p-3 font-mono text-sm tracking-tight text-fg"
            aria-label="Back to top"
            onClick={() => {
              // Unfreeze scroll before the global handler glides to the top.
              getLenis()?.start();
              setOpen(false);
            }}
          >
            NG<span className="text-accent">.</span>
          </a>
          <ul className="flex items-center gap-3 text-sm text-muted md:gap-8">
            {navLinks.map((link) => (
              <li key={link.href} className="hidden md:block">
                <a
                  href={link.href}
                  className="group relative inline-block py-2 transition-colors hover:text-fg"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
            <li className="hidden min-[400px]:block">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 items-center rounded-full border border-line px-4 text-fg transition-colors hover:border-accent hover:text-accent"
              >
                Say hi
              </a>
            </li>
            <li className="md:hidden">
              <div ref={menuButton}>
                <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
              </div>
            </li>
          </ul>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onNavigate={navigate} />}</AnimatePresence>
    </>
  );
}
