"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { glideTo, setLenis } from "@/lib/scroll";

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

    setLenis(lenis);

    // In-page links (#section, #top): cancel the browser's instant jump and
    // glide there instead. Links that handle navigation themselves (the
    // mobile menu) opt out with data-no-glide.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.hasAttribute("data-no-glide")) return;
      if (glideTo(link.getAttribute("href")!.slice(1))) e.preventDefault();
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(update);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
