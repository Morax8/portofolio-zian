"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/lib/data";
import { GithubIcon } from "../ui/BrandIcons";
import { ProjectShowcase } from "./ProjectShowcase";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  order,
  onClose,
}: {
  project: Project;
  order: number;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;

    const focusables = panel?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;

      const list = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (list.length === 0) return;

      const first = list[0];
      const last = list[list.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const hasLinks = Boolean(project.liveUrl || project.repoUrl);

  const modalContent = (
    <motion.div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        data-lenis-prevent
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-rule-dark-strong bg-obsidian text-ink-light shadow-2xl"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-rule-dark bg-obsidian/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-crimson/20 px-2.5 py-0.5 text-xs font-semibold text-crimson-bright">
              {String(order).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium text-ink-light-muted">
              {project.year}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule-dark text-ink-light-muted transition-colors hover:border-rule-dark-strong hover:text-ink-light"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <ProjectShowcase project={project} />

          <div className={project.screenshots?.length ? "mt-7" : undefined}>
            <h3 className="font-heading text-2xl leading-tight font-bold text-ink-light sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-light-muted">
              {project.desc}
            </p>
            {project.evidence && (
              <p className="mt-3 font-medium text-ink-light">{project.evidence}</p>
            )}

            <p className="mt-5 text-sm text-ink-light">
              {project.tags.join(" · ")}
            </p>

            {hasLinks && (
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-rule-dark pt-6">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson-light px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
                  >
                    <span>Open live site</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rule-dark-strong bg-obsidian-surface px-5 py-2.5 text-sm font-semibold text-ink-light transition-colors hover:border-ink-light hover:bg-obsidian-elevated"
                  >
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>View repository</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
