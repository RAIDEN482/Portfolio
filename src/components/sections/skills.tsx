"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { skills, education, experience, type SkillCategory, profile } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/animated-section";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";

const TABS: ("All" | SkillCategory)[] = [
  "All",
  "CSE & Technical",
  "Creative & Multimedia",
  "QA & Analytics",
  "Business & Ops",
];

const marqueeItems = [...skills, ...skills];

export function Skills() {
  const [activeTab, setActiveTab] = useState<"All" | SkillCategory>("All");

  const filteredSkills = skills.filter(
    (skill) => activeTab === "All" || skill.category === activeTab
  );

  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="container-edge mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">04</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              Skills & CV
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="max-w-2xl font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)]">
            The toolkit and <span className="text-gradient">experience</span> behind the work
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

      <div className="container-edge mx-auto mt-24 max-w-7xl">
        {/* Interactive Tabs */}
        <AnimatedSection>
          <div className="mb-8 flex flex-wrap gap-2 md:gap-4 border-b border-[var(--color-border)] pb-4">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors hover:text-[var(--color-ink)] outline-none",
                  activeTab === tab ? "text-[var(--color-ink)]" : "text-[var(--color-ink-faint)]"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--color-accent-2)] to-[var(--color-accent)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <motion.div layout className="flex flex-wrap gap-3 mb-24 min-h-[200px] content-start">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  key={skill.name}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-ink-muted)] shadow-sm"
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-2)]" />
                  {skill.name}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </AnimatedSection>

        {/* CV Split: Education & Experience */}
        <div className="grid gap-16 md:grid-cols-2 lg:gap-24">
          
          {/* Education */}
          <AnimatedSection>
            <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)] flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--color-border-strong)]" />
              Education & Awards
            </h3>
            <div className="flex flex-col gap-10">
              {education.map((item, i) => (
                <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-[var(--color-accent-2)]">
                  <span className="mb-2 block font-mono text-xs text-[var(--color-ink-faint)]">{item.period}</span>
                  <h4 className="text-lg font-medium text-[var(--color-ink)]">{item.degree}</h4>
                  <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{item.institution}</p>
                  {item.highlights && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="rounded-md border border-[var(--color-border)] px-2 py-1 text-[10px] text-[var(--color-ink-faint)]">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Experience */}
          <AnimatedSection delay={0.2}>
            <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)] flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--color-border-strong)]" />
              Experience Timeline
            </h3>
            <div className="flex flex-col gap-10 relative before:absolute before:left-[3px] before:top-2 before:bottom-2 before:w-px before:bg-[var(--color-border-strong)]">
              {experience.map((item, i) => (
                <div key={i} className="relative pl-8 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:border-2 before:border-[var(--color-surface)] before:bg-[var(--color-accent-2)] before:ring-1 before:ring-[var(--color-border)]">
                  <span className="mb-2 block font-mono text-xs text-[var(--color-ink-faint)]">{item.period}</span>
                  <h4 className="text-lg font-medium text-[var(--color-ink)]">{item.title}</h4>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">{item.description}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

        </div>

        {/* Download CV CTA */}
        <AnimatedSection className="mt-24 text-center">
          <MagneticButton
            href={profile.resumeUrl}
            cursorLabel="Download"
            download
            className="border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-surface)]"
          >
            <Download size={15} className="mr-1.5" />
            Download Full Resume
          </MagneticButton>
        </AnimatedSection>
      </div>
    </section>
  );
}