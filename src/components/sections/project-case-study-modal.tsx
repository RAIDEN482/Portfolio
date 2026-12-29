"use client";

/**
 * project-case-study-modal.tsx
 * ----------------------------------------------------------------------------
 * Accessible, portal-mounted case study modal for client or private projects
 * whose source repositories cannot be shared publicly.
 * Mounted via createPortal onto document.body so parent transforms (3D card
 * tilt, GSAP horizontal track) never trap or clip the fixed overlay.
 */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Lock, X } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCaseStudyModalProps {
  project: Project;
  open: boolean;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  open,
  onClose,
}: ProjectCaseStudyModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !project.caseStudy) return null;

  const { caseStudy } = project;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`case-study-title-${project.id}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                    {project.category}
                  </span>
                  <span className="text-[var(--color-ink-faint)]">•</span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-faint)]">
                    {project.year}
                  </span>
                </div>
                <h2
                  id={`case-study-title-${project.id}`}
                  className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[var(--color-ink)] sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              {/* Visual banner: real gallery if provided, otherwise bespoke design-system preview */}
              {caseStudy.gallery && caseStudy.gallery.length > 0 ? (
                <div className="mb-7 grid gap-4 sm:grid-cols-2">
                  {caseStudy.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)]"
                    >
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 90vw, 360px"
                          className="object-cover"
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="px-3.5 py-2.5 font-mono text-[11px] text-[var(--color-ink-muted)]">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div
                  className="mb-7 overflow-hidden rounded-2xl border border-[var(--color-border)] p-6 sm:p-8"
                  style={{
                    background: `linear-gradient(135deg, ${project.gradient[0]}26, ${project.gradient[1]}22), var(--color-surface-2)`,
                  }}
                >
                  <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
                        Client Case Study
                      </p>
                      <p className="mt-2 font-display text-3xl font-medium tracking-tight text-[var(--color-ink)] sm:text-4xl">
                        {caseStudy.client}
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                        {caseStudy.role}
                      </p>
                    </div>

                    {caseStudy.palette && caseStudy.palette.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                          Design Palette
                        </span>
                        <div className="flex items-center gap-2">
                          {caseStudy.palette.map((swatch) => (
                            <div
                              key={swatch.hex}
                              title={`${swatch.label} (${swatch.hex})`}
                              className="group flex flex-col items-center gap-1"
                            >
                              <span
                                className="h-8 w-8 rounded-lg border border-white/15"
                                style={{ backgroundColor: swatch.hex }}
                              />
                              <span className="font-mono text-[9px] text-[var(--color-ink-faint)]">
                                {swatch.hex}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Metadata strip */}
              <div className="mb-7 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)]/60 p-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                    Client
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                    {caseStudy.client}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                    {caseStudy.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                    Year
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                    {project.year}
                  </p>
                </div>
              </div>

              {/* Overview */}
              <p className="text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                {caseStudy.summary}
              </p>

              {/* Brief & Approach */}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--color-border)] p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                    The Brief
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {caseStudy.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--color-border)] p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                    The Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {caseStudy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[var(--color-accent-2)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverables & Stack */}
              <div className="mt-7 grid gap-5 border-t border-[var(--color-border)] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                    Deliverables
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {caseStudy.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--color-ink-muted)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-faint)]">
                    Stack & Typography
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--color-surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--color-ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Privacy / client note */}
              {caseStudy.note && (
                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)]/50 px-4 py-3 text-xs leading-relaxed text-[var(--color-ink-faint)]">
                  <Lock size={14} className="mt-0.5 shrink-0" />
                  <span>{caseStudy.note}</span>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[var(--color-border)] px-5 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
              >
                Close
              </button>

              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
                >
                  Visit Live Site
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

