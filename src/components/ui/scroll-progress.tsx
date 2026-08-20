"use client";

/**
 * scroll-progress.tsx
 * ----------------------------------------------------------------------------
 * A thin 3px gradient bar fixed at the very top of the viewport that fills
 * as the user scrolls down the page. Uses Framer Motion's useScroll +
 * useSpring for a smooth, slightly-lagged fill that feels premium rather
 * than mechanical. Styled with the same violet→teal signature gradient used
 * throughout the design system.
 */

import { useScroll, useSpring, motion } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // A spring makes the bar feel a touch more fluid than a raw scroll value —
  // it lags slightly on fast scrolls and eases into the final position.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      style={{
        scaleX,
        transformOrigin: "left",
        background: "var(--gradient-signature)",
      }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] pointer-events-none"
    />
  );
}
