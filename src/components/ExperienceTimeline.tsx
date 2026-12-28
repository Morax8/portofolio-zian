"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  EXPERIENCES,
  type ExperienceCategory,
  type ExperienceItem,
} from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = "ALL" | ExperienceCategory;

const FILTERS: Filter[] = [
  "ALL",
  "LEADERSHIP",
  "DEVELOPMENT",
  "LAB & SECURITY",
  "TEACHING",
];

const FILTER_LABELS: Record<Filter, string> = {
  ALL: "All roles",
  LEADERSHIP: "Leadership",
  DEVELOPMENT: "Development",
  "LAB & SECURITY": "Lab & security",
  TEACHING: "Teaching",
};

const EASE = [0.22, 1, 0.36, 1] as const;

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];
const PRESENT_KEY = 10_000 * 12;

function monthKey(token: string): number {
  const m = token
    .trim()
    .toLowerCase()
    .match(/([a-z]{3})[a-z]*\s+(\d{4})/);
  if (!m) return 0;
  const month = MONTHS.indexOf(m[1]);
  const year = Number(m[2]);
  return month < 0 || !year ? 0 : year * 12 + month;
}

function sortKeys(item: ExperienceItem): [number, number] {
  const parts = item.period.split(/[-–—]/).map((s) => s.trim());
  const start = monthKey(parts[0] ?? "");
  const endToken = parts[1] ?? "";
  const end =
    item.current || /present/i.test(endToken)
      ? PRESENT_KEY
      : monthKey(endToken) || start;
  return [end, start];
}

const SORTED_EXPERIENCES: ExperienceItem[] = [...EXPERIENCES].sort((a, b) => {
  const [aEnd, aStart] = sortKeys(a);
  const [bEnd, bStart] = sortKeys(b);
  return bEnd - aEnd || bStart - aStart;
});

const INITIAL_OPEN = new Set(
  SORTED_EXPERIENCES.filter((item) => item.current)
    .slice(0, 2)
    .map((item) => item.id),
);

export function ExperienceTimeline() {
  const reducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("ALL");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(INITIAL_OPEN);

  const visibleItems = useMemo(() => {
    if (filter === "ALL") return SORTED_EXPERIENCES;
    return SORTED_EXPERIENCES.filter((item) =>
      item.categories.includes(filter),
    );
  }, [filter]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [filter]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="experience"
      className="relative z-30 bg-obsidian py-24 text-ink-light sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          {/* Sticky left chapter header + category filter */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-heading text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
              Experience
            </h2>

            <div
              role="group"
              aria-label="Filter experience by track"
              className="mt-6 flex flex-wrap gap-x-5 lg:flex-col lg:items-start"
            >
              {FILTERS.map((f) => {
                const active = filter === f;
                const count =
                  f === "ALL"
                    ? SORTED_EXPERIENCES.length
                    : SORTED_EXPERIENCES.filter((i) => i.categories.includes(f))
                        .length;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 border-b-2 py-2 text-base font-medium transition-colors",
                      active
                        ? "border-crimson text-white"
                        : "border-transparent text-ink-light-muted hover:text-ink-light",
                    )}
                  >
                    <span>{FILTER_LABELS[f]}</span>
                    <span
                      className={cn(
                        "text-xs",
                        active ? "text-white" : "text-ink-light-muted/85",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: expandable chronological timeline */}
          <div className="border-t border-rule-dark-strong">
            {visibleItems.map((item) => {
              const isOpen = expandedIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="border-b border-rule-dark transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="group flex w-full items-start justify-between gap-4 py-4 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-light-muted">
                        <span className="font-medium text-ink-light">
                          {item.org}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{item.period}</span>
                        {item.current && (
                          <span className="text-xs font-semibold text-crimson-bright">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-heading text-xl leading-snug font-bold text-ink-light transition-colors group-hover:text-crimson-bright sm:text-2xl">
                        {item.role}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center text-ink-light-muted transition-colors group-hover:border-rule-dark-strong group-hover:text-ink-light"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.28,
                          ease: EASE,
                        }}
                        onAnimationComplete={() => ScrollTrigger.refresh()}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 pb-7 pl-0 sm:pr-12">
                          <ul className="space-y-2">
                            {item.highlights.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm leading-relaxed text-ink-light"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <p className="text-sm text-ink-light-muted">
                              {item.tags.join(" · ")}
                            </p>

                            {item.liveUrl && (
                              <a
                                href={item.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-crimson transition-colors hover:text-ink-light"
                              >
                                <span>Visit live site</span>
                                <ExternalLink
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
