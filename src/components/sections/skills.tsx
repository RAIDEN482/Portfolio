"use client";

/**
 * skills.tsx
 * ----------------------------------------------------------------------------
 * Two complementary views of the same skill set: an ambient infinite
 * marquee (CSS keyframe-driven, GPU-cheap, pauses on hover) for atmosphere,
 * and a categorized grid underneath for anyone who wants to actually read
 * and compare tools by discipline.
 */

import { skills } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/animated-section";
import { cn } from "@/lib/utils";

const categories = ["Creative", "Development", "Analysis"] as const;

// Duplicate the list once, at module scope, so the marquee can loop
// seamlessly without recomputing this array on every render.
const marqueeItems = [...skills, ...skills];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="container-edge mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">04</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              Skills & Tools
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="max-w-2xl font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)]">
            The toolkit behind{" "}
            <span className="text-gradient">the work</span>
          </h2>
        </AnimatedSection>
      </div>

      {/* Marquee — full bleed, outside the max-width container */}
      <div className="group relative mt-16 overflow-hidden border-y border-[var(--color-border)] py-6">
        <div className="animate-marquee group-hover:[animation-play-state:paused] flex w-max gap-10">
          {marqueeItems.map((skill, i) => (
            <span
              key={`${skill.name}-${i}`}
              className="font-display whitespace-nowrap text-3xl font-medium text-[var(--color-ink-faint)] md:text-4xl"
            >
              {skill.name}
              <span className="mx-5 text-[var(--color-accent)]">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Categorized grid */}
      <div className="container-edge mx-auto mt-16 max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          {categories.map((category, ci) => (
            <AnimatedSection key={category} delay={ci * 0.1}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
                {category}
              </h3>
              <ul className="flex flex-col gap-3">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => (
                    <li
                      key={skill.name}
                      className={cn(
                        "flex items-center gap-3 border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
                      )}
                    >
                      <span className="h-1 w-1 rounded-full bg-[var(--color-accent-2)]" />
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}