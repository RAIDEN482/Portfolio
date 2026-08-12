"use client";

/**
 * glass-card.tsx
 * ----------------------------------------------------------------------------
 * A reusable glassmorphic panel: translucent surface, subtle border, and a
 * soft blur. Used across Services, Skills, and Contact for a consistent
 * "frosted glass over the void" material language.
 */

import { type ReactNode, type MouseEvent, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Enables a subtle radial highlight that follows the cursor. */
  interactive?: boolean;
}

export function GlassCard({
  children,
  className,
  interactive = true,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setGlow((g) => ({ ...g, opacity: 0 }));
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "glass relative rounded-3xl p-8 transition-[border-color,transform] duration-500 ease-out hover:border-[var(--color-border-strong)]",
        className
      )}
    >
      {interactive && (
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-500"
          style={{
            opacity: glow.opacity * 0.12,
            background: `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, var(--color-accent), transparent 70%)`,
          }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
