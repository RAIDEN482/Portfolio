"use client";

/**
 * projects.tsx
 * ----------------------------------------------------------------------------
 * The showpiece interaction: as the user scrolls down through this
 * section's vertical height, GSAP ScrollTrigger drives the inner rail
 * horizontally, turning normal page scroll into a cinematic side-scroll
 * through the project list — similar to gallery/film-reel browsing.
 *
 * Falls back gracefully: on touch devices (where the horizontal-drag feel
 * doesn't translate well to vertical scroll-jacking) the rail becomes a
 * native horizontally-swipeable list instead.
 */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectCard } from "./project-card";
import { AnimatedSection } from "@/components/ui/animated-section";

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Total horizontal distance the track needs to travel so its final
    // card aligns with the right edge of the viewport.
    const getScrollDistance = () => track.scrollWidth - section.clientWidth;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    }, section);

    // Keep the pin distance in sync if the track's content changes size
    // after mount (e.g. a project screenshot finishes loading late) or the
    // window is resized/rotated. Without this, `end` can go stale until the
    // next full page reload.
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(track);

    return () => {
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, [isDesktop]);

  return (
    <section id="work" ref={sectionRef} className="relative overflow-hidden py-28 md:py-0">
      <div
        className={
          isDesktop
            ? "flex h-screen flex-col justify-center"
            : "container-edge"
        }
      >
        <div className="container-edge mb-12 md:mb-10">
          <div className="mx-auto max-w-7xl">
            <AnimatedSection>
              <div className="mb-12 flex items-center gap-3">
                <span className="font-mono text-xs text-[var(--color-accent-2)]">03</span>
                <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                  Featured Work
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-xl font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-tight text-[var(--color-ink)]">
                  Selected{" "}
                  <span className="text-gradient">projects</span> & experiments
                </h2>
                <p className="hidden items-center gap-2 font-mono text-xs text-[var(--color-ink-faint)] md:flex">
                  Scroll to explore <ArrowRight size={14} />
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Horizontal rail */}
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-6 overflow-x-auto px-[clamp(1.25rem,5vw,6rem)] pb-4 md:overflow-x-visible"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* Trailing spacer so the last card can fully clear the viewport */}
          <div className="w-2 shrink-0 md:w-4" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}