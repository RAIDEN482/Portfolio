"use client";

/**
 * testimonials.tsx
 * ----------------------------------------------------------------------------
 * A social proof section: card grid of client/collaborator quotes. Each card
 * uses the site's glass aesthetic — semi-transparent surface, subtle border —
 * and a large accent-coloured opening quote mark for visual drama.
 * Cards animate in on scroll with a staggered reveal.
 */

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="container-edge relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">05</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              Testimonials
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.05}>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)] mb-4">
            Kind words from{" "}
            <span className="text-gradient">people I&apos;ve worked with</span>
          </h2>
          <p className="text-base text-[var(--color-ink-muted)] max-w-xl mb-16">
            Feedback that keeps the bar high and the collaboration ongoing.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass relative flex flex-col gap-6 rounded-2xl p-8"
            >
              {/* Large decorative opening quote */}
              <span
                aria-hidden="true"
                className="absolute right-8 top-6 font-display text-[6rem] leading-none text-[var(--color-accent)] opacity-10 select-none pointer-events-none"
              >
                &ldquo;
              </span>

              {/* Quote body */}
              <blockquote className="relative z-10 text-base leading-relaxed text-[var(--color-ink-muted)] md:text-[1.05rem]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              {/* Attribution */}
              <div className="flex items-center gap-4 border-t border-[var(--color-border)] pt-5">
                {/* Avatar initials */}
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                  style={{
                    background: "var(--gradient-signature)",
                  }}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-ink)]">
                    {item.name}
                  </p>
                  <p className="font-mono text-xs text-[var(--color-ink-faint)]">
                    {item.role}
                    {item.company && (
                      <span className="text-[var(--color-accent-2)]">
                        {" "}· {item.company}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
