"use client";

/**
 * animated-section.tsx
 * ----------------------------------------------------------------------------
 * A thin wrapper around Framer Motion's viewport-triggered fade/rise
 * animation, used to bring section content in as the user scrolls down the
 * page. Centralising this keeps timing/easing consistent everywhere.
 */

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distance (px) the content travels in from. */
  y?: number;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function AnimatedSection({
  children,
  className,
  delay = 0,
  y = 32,
}: AnimatedSectionProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
