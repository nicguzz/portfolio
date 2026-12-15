"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scrolling (Lenis) driven by GSAP's ticker, so ScrollTrigger and
 * Lenis share a single animation loop. Lenis is created here directly (not
 * via <ReactLenis>) so the instance exists before we hook it to the ticker.
 * Lenis honors prefers-reduced-motion by default (scroll tracks input 1:1),
 * and MotionConfig does the same for every Motion animation on the page.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });

    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // In-page links (#section, #top): cancel the browser's instant jump and
    // glide there instead, with a fixed duration and an ease-in-out curve.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      const target = id === "top" || id === "" ? 0 : document.getElementById(id);
      if (target === null) return;

      e.preventDefault();
      const distance = Math.abs(
        (typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY) -
          window.scrollY,
      );
      lenis.scrollTo(target, {
        offset: typeof target === "number" ? 0 : -80,
        // Longer trips take a bit longer, within 1.4–2.6s
        duration: Math.min(2.6, Math.max(1.4, distance / 1800)),
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
