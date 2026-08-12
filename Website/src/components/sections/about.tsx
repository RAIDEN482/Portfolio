"use client";

/**
 * about.tsx
 * ----------------------------------------------------------------------------
 * Profile photo, bio, education, and a pill-grid of core strengths. Layout
 * pairs a portrait against a pull-quote-style opening line and supporting
 * bio paragraphs, collapsing to a single column on mobile.
 */

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { profile, strengths } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/animated-section";
import { ProfilePhoto } from "@/components/ui/profile-photo";

export function About() {
  return (
    <section id="about" className="container-edge relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        {/* Section label */}
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">01</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              About
            </span>
          </div>
        </AnimatedSection>

        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          {/* Profile photo */}
          <AnimatedSection>
            <ProfilePhoto className="aspect-[4/5] w-full max-w-xs lg:max-w-none" />
          </AnimatedSection>

          <div className="grid gap-16 md:grid-cols-[1.1fr_1fr] md:gap-12">
            {/* Opening statement */}
            <AnimatedSection delay={0.05}>
              <h2 className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)]">
                Two disciplines,{" "}
                <span className="text-gradient">one practice</span> — visuals
                that communicate, systems that work.
              </h2>
            </AnimatedSection>

            {/* Bio + education */}
            <div className="flex flex-col gap-8">
              {profile.bio.map((paragraph, i) => (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <p className="text-base leading-relaxed text-[var(--color-ink-muted)] md:text-lg">
                    {paragraph}
                  </p>
                </AnimatedSection>
              ))}

              <AnimatedSection delay={0.3}>
                <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-6">
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      size={18}
                      className="mt-0.5 shrink-0 text-[var(--color-accent-2)]"
                    />
                    <p className="text-sm text-[var(--color-ink-muted)]">
                      <span className="text-[var(--color-ink)]">Education</span>
                      <br />
                      {profile.university}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-[var(--color-accent-2)]"
                    />
                    <p className="text-sm text-[var(--color-ink-muted)]">
                      <span className="text-[var(--color-ink)]">Based in</span>
                      <br />
                      {profile.location}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Core strengths */}
        <AnimatedSection delay={0.1}>
          <div className="mt-20">
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
              Core strengths
            </p>
            <div className="flex flex-wrap gap-3">
              {strengths.map((strength, i) => (
                <motion.span
                  key={strength}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ delay: i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]"
                >
                  {strength}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
