"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 4500;
const SWIPE_PX = 50;
const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectShowcase({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  const shots = project.screenshots ?? [];
  const count = shots.length;
  const hasShots = count > 0;
  const showCtrls = count > 1;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(true);
  const touchX = useRef<number | null>(null);

  const paginate = useCallback(
    (d: number) => {
      setDirection(d);
      setIndex((i) => (i + d + count) % count);
    },
    [count],
  );

  const goTo = (n: number) => {
    if (n === index) return;
    setDirection(n > index ? 1 : -1);
    setIndex(n);
  };

  const playing = hasShots && showCtrls && !reduce && !userPaused && !hovering;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => paginate(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [playing, index, paginate]);

  useEffect(() => {
    if (!showCtrls) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") paginate(1);
      else if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showCtrls, paginate]);

  if (!hasShots) return null;

  const stage = shots[0];
  const current = shots[index] ?? stage;
  const slide = reduce ? 0 : 48;

  return (
    <figure className={cn("w-full", className)}>
      <div
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null || !showCtrls) return;
          const dx =
            (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) >= SWIPE_PX) paginate(dx < 0 ? 1 : -1);
        }}
        style={
          stage.height > stage.width
            ? { height: "min(56svh, 580px)" }
            : { aspectRatio: `${stage.width} / ${stage.height}` }
        }
        className="relative w-full overflow-hidden rounded-xl border border-rule-dark bg-obsidian-surface"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current.src}
            custom={direction}
            initial={{ x: direction > 0 ? slide : -slide, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -slide : slide, opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={`${project.title} screenshot ${index + 1} of ${count}`}
              fill
              sizes="(max-width: 896px) 100vw, 832px"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {showCtrls && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous screenshot"
              className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-rule-dark bg-obsidian/80 text-ink-light backdrop-blur-xs transition-colors hover:bg-obsidian"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next screenshot"
              className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-rule-dark bg-obsidian/80 text-ink-light backdrop-blur-xs transition-colors hover:bg-obsidian"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-light-muted">
        <div className="flex items-center gap-2">
          <span>
            {index + 1} / {count}
          </span>
          {host && (
            <>
              <span aria-hidden="true">·</span>
              <span className="truncate">{host}</span>
            </>
          )}
        </div>

        {showCtrls && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`View screenshot ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index
                      ? "w-6 bg-crimson"
                      : "w-2 bg-rule-dark-strong hover:bg-ink-light-muted",
                  )}
                />
              ))}
            </div>

            {!reduce && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
                className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule-dark text-ink-light-muted transition-colors hover:border-rule-dark-strong hover:text-ink-light"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
