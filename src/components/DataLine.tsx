"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease } from "./Reveal";

// Fixed data points (no Math.random: the page is prerendered).
// A noisy stream that settles into a clear upward trend: data → clarity.
const POINTS = [
  42, 48, 39, 55, 44, 61, 47, 58, 52, 66, 49, 63, 58, 70, 62, 74, 69, 78, 75,
  83, 80, 87, 85, 92,
];

const W = 1200;
const H = 300;
const PAD = 16;

function toXY(values: number[]) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values.map((v, i) => ({
    x: (i / (values.length - 1)) * W,
    y: PAD + (1 - (v - min) / (max - min)) * (H - PAD * 2),
  }));
}

/** Catmull-Rom spline through the points, as cubic Bézier segments. */
function smoothPath(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

const pts = toXY(POINTS);
const line = smoothPath(pts);
const area = `${line} L ${W} ${H} L 0 ${H} Z`;
const last = pts[pts.length - 1];

/** Decorative chart that draws itself across the hero. */
export function DataLine({ delay = 0.6 }: { delay?: number }) {
  // With reduced motion, jump straight to the finished chart. Initial state
  // stays identical to the server render to avoid a hydration mismatch.
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dl-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="dl-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="60%" stopColor="var(--accent)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Faint horizontal grid lines */}
      {[0.25, 0.5, 0.75].map((f, i) => (
        <motion.line
          key={f}
          x1="0"
          x2={W}
          y1={H * f}
          y2={H * f}
          stroke="var(--line)"
          strokeDasharray="4 8"
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: delay + i * 0.1 }}
        />
      ))}

      <motion.path
        d={area}
        fill="url(#dl-area)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 1.2, delay: delay + 1.4, ease }}
      />

      <motion.path
        d={line}
        fill="none"
        stroke="url(#dl-stroke)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

/** Position of the final data point, as % of the chart box (for the live dot). */
export const lastPoint = { left: `${(last.x / W) * 100}%`, top: `${(last.y / H) * 100}%` };
