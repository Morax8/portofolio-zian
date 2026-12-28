"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) =>
      document.getElementById(l.href.slice(1)),
    ).filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setActiveId(sections.findLast((section) => visible.has(section))?.id ?? "");
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeMenu = () => setOpen(false);
    desktop.addEventListener("change", closeMenu);
    pause();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeMenu);
      resume();
    };
  }, [open, pause, resume]);

  return (
    <header className="fixed inset-x-0 top-0 z-60 px-4 pt-3 sm:px-6 md:px-10">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-300",
          scrolled
            ? "border border-rule-dark bg-obsidian/92 text-ink-light shadow-lg shadow-black/20 backdrop-blur-md"
            : "border border-transparent bg-obsidian/45 text-ink-light backdrop-blur-sm",
        )}
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2.5 py-2 font-heading text-sm font-bold tracking-tight text-ink-light"
        >
          <span className="h-2.5 w-2.5 rounded-xs bg-crimson" aria-hidden="true" />
          <span>{PROFILE.name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-ink-light"
                    : "text-ink-light-muted hover:text-ink-light",
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-crimson"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            );
          })}

          <a
            href={PROFILE.resumeHref}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-rule-dark-strong bg-obsidian-surface px-4 text-sm font-semibold text-ink-light transition-colors hover:border-ink-light hover:bg-obsidian-elevated"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Résumé</span>
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule-dark text-ink-light transition-colors hover:border-rule-dark-strong md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="mx-auto mt-2 max-h-[calc(100dvh-5.5rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-2xl border border-rule-dark bg-obsidian/96 p-4 text-ink-light shadow-2xl backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-rule-dark px-2 text-base font-medium text-ink-light-muted transition-colors hover:text-ink-light"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resumeHref}
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-crimson-light px-5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Résumé (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
