"use client";

/**
 * split-text.tsx
 * ----------------------------------------------------------------------------
 * Splits text into individual characters or words and staggers their
 * entrance with Framer Motion. Used for the hero name and section headings
 * to give type real presence on load / on scroll into view.
 */

import { motion, type Variants } from "framer-motion";
import { useMemo } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  /** "chars" gives a tighter, more deliberate reveal; "words" reads faster. */
  splitBy?: "chars" | "words";
  /** Delay (s) before the stagger sequence begins. */
  delay?: number;
  /** Stagger interval (s) between each unit. */
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** When true, plays immediately (use for hero). Otherwise plays on viewport entry. */
  immediate?: boolean;
}

const container: Variants = {
  hidden: {},
  visible: {},
};

const unit: Variants = {
  hidden: {
    y: "110%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function SplitText({
  text,
  className,
  splitBy = "chars",
  delay = 0,
  stagger = 0.03,
  as = "span",
  immediate = false,
}: SplitTextProps) {
  const units = useMemo(() => {
    if (splitBy === "words") {
      return text.split(" ");
    }
    return Array.from(text);
  }, [text, splitBy]);

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      style={{ display: "block" }}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, margin: "-10%" } })}
      variants={container}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {units.map((u, i) => (
        <span
          key={`${u}-${i}`}
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
          }}
          aria-hidden="true"
        >
          <motion.span
            variants={unit}
            style={{ display: "inline-block" }}
          >
            {u === " " ? "\u00A0" : u}
            {splitBy === "words" && i !== units.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
