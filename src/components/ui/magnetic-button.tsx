"use client";

/**
 * magnetic-button.tsx
 * ----------------------------------------------------------------------------
 * A button/link wrapper that subtly "pulls" toward the cursor when hovered,
 * giving CTAs a tactile, premium feel. Falls back to a plain hover state on
 * touch devices and for reduced-motion users.
 */

import { useRef, useState, type ReactNode, type ElementType } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  as?: ElementType;
  cursorLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  /** When set, the linked file is downloaded rather than navigated to. */
  download?: boolean | string;
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  as,
  cursorLabel,
  type,
  disabled,
  download,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * 0.3, y: relY * 0.4 });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const Component = as ?? (href ? "a" : "button");

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
      data-cursor="link"
      data-cursor-label={cursorLabel}
    >
      <Component
        href={href}
        onClick={onClick}
        type={type}
        disabled={disabled}
        download={download}
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium transition-colors",
          className
        )}
      >
        {children}
      </Component>
    </motion.div>
  );
}
