"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectIndexProps {
  projects: Project[];
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <>
      <div className="border-t border-border">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className="group grid w-full cursor-pointer grid-cols-1 gap-3 border-b border-border py-7 text-left transition-colors last:border-b-0 hover:bg-surface/60 focus-visible:bg-surface/60 focus-visible:outline-none sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3"
          >
            <span className="font-mono text-xs tracking-wider text-muted sm:col-span-1">
              {project.index}
            </span>

            <div className="sm:col-span-5">
              <h3 className="font-serif text-2xl leading-snug tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.7rem]">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-col gap-1 text-xs text-ink-secondary sm:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {project.category}
              </span>
              <span>{project.stack.slice(0, 3).join(" · ")}</span>
            </div>

            <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-3">
              <span className="font-mono text-xs tabular-nums text-muted">
                {project.year}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                strokeWidth={1.6}
              />
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-modal-title-${selected.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
          >
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-border bg-bg p-7 shadow-2xl sm:rounded-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                <span>{selected.index}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selected.year}</span>
              </div>

              <h3
                id={`project-modal-title-${selected.id}`}
                className="mt-3 pr-10 font-serif text-3xl tracking-tight text-ink sm:text-4xl"
              >
                {selected.title}
              </h3>

              <p className="mt-2 text-base text-ink-secondary">{selected.tagline}</p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-4 text-sm">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Role
                  </span>
                  <span className="mt-1 block text-ink">{selected.role}</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                    Stack
                  </span>
                  <span className="mt-1 block text-ink">
                    {selected.stack.join(" · ")}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-ink-secondary">
                {selected.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                )}
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm text-ink transition-colors hover:border-border-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>GitHub profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </a>
                )}
                {!selected.liveUrl && !selected.repoUrl && selected.note && (
                  <p className="font-mono text-xs leading-relaxed text-muted">
                    {selected.note}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
