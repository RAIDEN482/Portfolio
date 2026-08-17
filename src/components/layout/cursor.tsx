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
import { motion, useMotionValue, useSpring, animate } from "framer-motion";

type CursorVariant = "default" | "link" | "view" | "drag";

const RING_DEFAULT = "color-mix(in srgb, var(--color-surface) 30%, transparent)";
const RING_DRAG = "color-mix(in srgb, var(--color-accent) 25%, transparent)";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  // `label` still needs to be React state since it's rendered text content,
  // but it's the only piece of hover state that goes through React — size
  // and color are driven imperatively below so repeated hovers over
  // interactive elements don't trigger a re-render each time.
  const [label, setLabel] = useState("");
  const labelRef = useRef("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  // Ring size/color are plain motion values, animated imperatively via
  // Framer's `animate()` — this bypasses React reconciliation entirely.
  const ringSize = useMotionValue(36);
  const ringColor = useMotionValue(RING_DEFAULT);

  const frame = useRef<number | null>(null);
  const currentVariant = useRef<CursorVariant>("default");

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
      const cursorType = target
        ? ((target.getAttribute("data-cursor") as CursorVariant) || "default")
        : "default";
      const nextLabel = target ? target.getAttribute("data-cursor-label") || "" : "";

      // Bail out early if nothing actually changed — mouseover bubbles
      // repeatedly while moving across children of the same target.
      if (cursorType === currentVariant.current && nextLabel === labelRef.current) {
        return;
      }
      currentVariant.current = cursorType;

      const isExpanded = cursorType === "link" || cursorType === "view";
      animate(ringSize, isExpanded ? 88 : 36, {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
      });
      animate(ringColor, cursorType === "drag" ? RING_DRAG : RING_DEFAULT, {
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
      });

      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [mouseX, mouseY, ringSize, ringColor]);

  if (!enabled) return null;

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
          width: ringSize,
          height: ringSize,
          backgroundColor: ringColor,
          x: "-50%",
          y: "-50%",
        }}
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