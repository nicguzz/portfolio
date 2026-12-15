"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

/** Soft spotlight that follows the mouse. Desktop pointers only. */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(useMotionValue(-1000), { stiffness: 120, damping: 25 });
  const y = useSpring(useMotionValue(-1000), { stiffness: 120, damping: 25 });
  const background = useMotionTemplate`radial-gradient(500px circle at ${x}px ${y}px, color-mix(in srgb, var(--accent) 7%, transparent), transparent 70%)`;

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!fine.matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- enable only after checking the device on the client
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background }}
    />
  );
}
