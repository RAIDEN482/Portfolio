"use client";

/**
 * gradient-mesh.tsx
 * ----------------------------------------------------------------------------
 * The hero's ambient background: a slow-drifting violet/teal gradient mesh
 * plus a handful of faint multimedia-themed icons (camera, code, palette)
 * that float gently in parallax. This stands in for "particle effects" but
 * stays purposeful — each icon ties directly to the services offered below,
 * rather than being decorative noise.
 */

import { motion } from "framer-motion";
import { Camera, Code2, Palette, Film, BarChart3, Bug } from "lucide-react";

const floatingIcons = [
  { Icon: Camera, top: "14%", left: "8%", size: 28, duration: 9, delay: 0 },
  { Icon: Code2, top: "68%", left: "12%", size: 24, duration: 11, delay: 1.2 },
  { Icon: Film, top: "22%", left: "86%", size: 26, duration: 10, delay: 0.6 },
  { Icon: Palette, top: "78%", left: "82%", size: 24, duration: 8.5, delay: 1.8 },
  { Icon: BarChart3, top: "48%", left: "92%", size: 20, duration: 12, delay: 0.3 },
  { Icon: Bug, top: "85%", left: "45%", size: 18, duration: 9.5, delay: 2.1 },
];

export function GradientMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Primary violet glow, top-left */}
      <motion.div
        className="absolute -left-1/4 -top-1/4 h-[60vw] w-[60vw] rounded-full opacity-40 blur-[120px]"
        style={{ background: "var(--color-accent)" }}
        animate={{
          x: [0, 60, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Secondary teal glow, bottom-right */}
      <motion.div
        className="absolute -bottom-1/3 -right-1/4 h-[55vw] w-[55vw] rounded-full opacity-30 blur-[130px]"
        style={{ background: "var(--color-accent-2)" }}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Faint grid to ground the composition technically */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
        }}
      />

      {/* Floating multimedia icons — each corresponds to a real service */}
      {floatingIcons.map(({ Icon, top, left, size, duration, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden text-[var(--color-ink)] opacity-[0.18] md:block"
          style={{ top, left }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 6, 0],
          }}
          transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={size} strokeWidth={1.25} />
        </motion.div>
      ))}
    </div>
  );
}
