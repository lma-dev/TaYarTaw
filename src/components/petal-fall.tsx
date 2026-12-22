"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Drift = {
  id: number;
  left: number; // vw start position
  size: number; // px
  duration: number; // s — slow & peaceful
  delay: number; // s — staggered entry
  sway: number; // px horizontal drift amplitude
  rotate: number; // total rotation (deg)
  color: string;
  opacity: number;
};

// Bodhi leaf greens & gold.
const LEAF_COLORS = [
  "#a2b294", // leaf green
  "#bbc3a2", // fresh green
  "#c6b88e", // gold-green
];

// Deterministic so server and client render identically (no hydration mismatch).
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeDrift(count: number): Drift[] {
  const rand = mulberry32(20260626);
  return Array.from({ length: count }, (_, id) => {
    const dir = id % 2 === 0 ? 1 : -1;
    return {
      id,
      left: rand() * 100,
      size: 13 + rand() * 15,
      duration: 17 + rand() * 13,
      delay: -rand() * 18, // already drifting when the invitation opens
      sway: 30 + rand() * 60,
      rotate: dir * (140 + rand() * 220),
      color: LEAF_COLORS[id % LEAF_COLORS.length],
      opacity: 0.30 + rand() * 0.23,
    };
  });
}

function BodhiLeaf({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      style={{ filter: "drop-shadow(0 2px 4px oklch(0 0 0 / 0.08))" }}
    >
      {/* heart-shaped Bodhi leaf with a long drip-tip */}
      <path
        d="M12 29 C 10 22 3 19 2 12 C 1 6 6 2 9 5 C 10.5 6.5 12 8 12 8 C 12 8 13.5 6.5 15 5 C 18 2 23 6 22 12 C 21 19 14 22 12 29 Z"
        fill={color}
      />
      {/* central vein */}
      <path d="M12 8 L12 27" stroke="oklch(0 0 0 / 0.14)" strokeWidth="0.7" />
    </svg>
  );
}

export function PetalFall({ count = 18 }: { count?: number }) {
  const reduceMotion = useReducedMotion();
  const items = useMemo(() => makeDrift(count), [count]);

  if (reduceMotion) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {items.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.left}vw` }}
          initial={{ y: "-12vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "114vh",
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4, 0],
            rotate: p.rotate,
            opacity: [0, p.opacity, p.opacity, p.opacity, 0],
          }}
          transition={{
            y: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" },
            rotate: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" },
            x: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <BodhiLeaf size={p.size} color={p.color} />
        </motion.div>
      ))}
    </div>
  );
}
