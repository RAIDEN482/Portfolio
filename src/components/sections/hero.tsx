"use client";

/**
 * hero.tsx
 * ----------------------------------------------------------------------------
 * The page's thesis statement: an oversized two-line name treatment, a
 * dynamic tagline, and two clear calls to action. The name reveals with a
 * per-character stagger (split-text), then a thin animated gradient rule
 * "draws itself" beneath it — a quiet nod to a video timeline scrubber /
 * code cursor, tying the creative and technical identity together visually.
 */

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { SplitText } from "@/components/ui/split-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { GradientMesh } from "@/components/ui/gradient-mesh";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100vh] flex-col justify-between overflow-hidden pt-32 pb-10"
    >
      <GradientMesh />

      <div className="container-edge relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-2)] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent-2)]" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
            {profile.availability} — {profile.location}
          </p>
        </motion.div>

        {/* Name — the hero's centrepiece */}
        <h1 className="font-display -ml-1 text-[clamp(2.75rem,11vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-[var(--color-ink)]">
          <SplitText
            text={profile.firstName}
            splitBy="chars"
            immediate
            delay={0.3}
            stagger={0.035}
          />
          <span className="block text-gradient">
            <SplitText
              text={profile.lastName}
              splitBy="chars"
              immediate
              delay={0.3 + profile.firstName.length * 0.035 + 0.05}
              stagger={0.025}
            />
          </span>
        </h1>

        {/* Animated gradient rule — "draws itself" beneath the name */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.3, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left" }}
          className="mt-8 h-[2px] w-full max-w-md"
        >
          <div className="h-full w-full" style={{ background: "var(--gradient-signature)" }} />
        </motion.div>

        {/* Tagline + subtitle */}
        <div className="mt-8 grid max-w-3xl gap-5 md:grid-cols-[auto_1fr] md:gap-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-lg font-medium text-[var(--color-ink)] md:text-xl"
          >
            {profile.role}
            <span className="text-[var(--color-ink-muted)]"> · {profile.tagline}</span>
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)] md:text-lg"
        >
          {profile.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#work"
            cursorLabel="Scroll"
            className="bg-[var(--color-ink)] text-[var(--color-void)]"
            onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowUpRight
              size={16}
              className="ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            cursorLabel="Say hi"
            className="border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get In Touch
          </MagneticButton>

          {/* Resume download — drop public/resume.pdf to activate */}
          <MagneticButton
            href={profile.resumeUrl}
            cursorLabel="Download"
            download
            className="border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            <Download size={15} className="mr-1.5" />
            Download CV
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="container-edge relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
          Multimedia × Technology
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-[var(--color-ink-faint)]"
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
