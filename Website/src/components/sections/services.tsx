"use client";

/**
 * services.tsx
 * ----------------------------------------------------------------------------
 * Grid of expertise areas, each a glassmorphic card with an icon, numbered
 * index, description, and tag chips. The numbering (01–06) is meaningful
 * here too — it mirrors the section index pattern used site-wide and gives
 * each card a clear identity at a glance.
 */

import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedSection } from "@/components/ui/animated-section";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="container-edge relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">02</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              Expertise
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="max-w-2xl font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)]">
            What I bring to{" "}
            <span className="text-gradient">the table</span>
          </h2>
        </AnimatedSection>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.id} delay={(i % 3) * 0.1}>
                <GlassCard className="group h-full">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-surface-2)] text-[var(--color-accent-2)] transition-colors duration-300 group-hover:bg-[var(--color-accent)] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs text-[var(--color-ink-faint)]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-medium leading-snug text-[var(--color-ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[11px] text-[var(--color-ink-faint)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
