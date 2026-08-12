"use client";

/**
 * cursor.tsx
 * ----------------------------------------------------------------------------
 * A custom cursor with a soft glassmorphic "lens" feel — a nod to the
 * photography/videography side of the portfolio (an aperture follows you
 * around the page). Disabled automatically on touch devices and for users
 * who prefer reduced motion.
 *
 * The dot follows the pointer instantly; the ring trails behind with a
 * spring for a smooth, weighted feel. Hovering an element with
 * `data-cursor="link"` or `data-cursor="view"` grows the ring and swaps
 * the label, giving interactive affordance without extra UI chrome.
 */

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "link" | "view" | "drag";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  const frame = useRef<number | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || prefersReducedMotion) return;

    setEnabled(true);

    function handleMove(e: MouseEvent) {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    }

    function handleOver(e: MouseEvent) {
      const target = (e.target as HTMLElement)?.closest("[data-cursor]");
      if (target) {
        const cursorType = target.getAttribute("data-cursor") as CursorVariant;
        setVariant(cursorType || "default");
        setLabel(target.getAttribute("data-cursor-label") || "");
      } else {
        setVariant("default");
        setLabel("");
      }
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isExpanded = variant === "link" || variant === "view";

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      {/* Sharp inner dot — tracks instantly */}
      <motion.div
        className="absolute rounded-full bg-[var(--color-accent-2)]"
        style={{
          left: mouseX,
          top: mouseY,
          width: 6,
          height: 6,
          x: "-50%",
          y: "-50%",
        }}
      />
      {/* Trailing glass ring — springs behind, expands on interactive hover */}
      <motion.div
        className="glass absolute flex items-center justify-center rounded-full border border-[var(--color-border-strong)]"
        style={{
          left: ringX,
          top: ringY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          width: isExpanded ? 88 : 36,
          height: isExpanded ? 88 : 36,
          backgroundColor:
            variant === "drag"
              ? "color-mix(in srgb, var(--color-accent) 25%, transparent)"
              : "color-mix(in srgb, var(--color-surface) 30%, transparent)",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-ink)]"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
