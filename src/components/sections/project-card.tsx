"use client";

/**
 * project-card.tsx
 * ----------------------------------------------------------------------------
 * A single project card used inside the horizontal scroll rail. If the
 * project has an `image` set (in src/lib/data.ts), that real screenshot is
 * shown via next/image with a zoom-on-hover effect. Otherwise it falls back
 * to a generated gradient + the project's initial as a placeholder graphic.
 * Includes a subtle 3D tilt driven by pointer position.
 */

import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectCaseStudyModal } from "./project-case-study-modal";

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [modalOpen, setModalOpen] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  const cardInner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ transformPerspective: 900 }}
      className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] text-left"
    >
      {/* Cover — real screenshot if provided, otherwise gradient placeholder */}
      <div className="relative h-56 w-full overflow-hidden md:h-64">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 78vw, 420px"
            className="object-cover scale-110 transition-transform duration-700 ease-out group-hover:scale-125"
          />
        ) : (
          <div
            className="absolute inset-0 scale-110 transition-transform duration-700 ease-out group-hover:scale-125"
            style={{
              background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {!project.image && (
          <span className="absolute bottom-4 left-5 font-display text-5xl font-medium text-white/90">
            {project.title.charAt(0)}
          </span>
        )}
        <span className="absolute top-4 right-5 font-mono text-xs text-white/70">
          {project.year}
        </span>
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent-2)]">
              {project.category}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-medium text-[var(--color-ink)]">
              {project.title}
            </h3>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white">
            <ArrowUpRight size={15} />
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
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
    </motion.div>
  );

  if (project.caseStudy) {
    return (
      <>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          data-cursor="view"
          data-cursor-label="Case Study"
          className="project-card group block w-[78vw] shrink-0 cursor-pointer md:w-[420px]"
        >
          {cardInner}
        </button>
        <ProjectCaseStudyModal
          project={project}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      </>
    );
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="view"
      data-cursor-label="View"
      className="project-card group block w-[78vw] shrink-0 md:w-[420px]"
    >
      {cardInner}
    </a>
  );
}