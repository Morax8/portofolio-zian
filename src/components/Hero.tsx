"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 64rem)",
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;
        const ctx = gsap.context(() => {
          gsap.from("[data-hero-letter]", {
            yPercent: 32,
            duration: 0.75,
            ease: "power4.out",
            stagger: 0.03,
          });

          gsap.from("[data-hero-portrait]", {
            y: 28,
            duration: 0.85,
            ease: "power3.out",
          });

          gsap.from("[data-hero-chip]", {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.1,
            delay: 0.25,
          });

          if (conditions.desktop) {
            ScrollTrigger.create({
              trigger: root,
              start: "top top",
              end: "bottom top",
              pin: true,
              pinSpacing: false,
            });
          }

          const scrubTl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          scrubTl
            .to("[data-hero-line-1]", { xPercent: -18, ease: "none" }, 0)
            .to("[data-hero-line-2]", { xPercent: 18, ease: "none" }, 0)
            .to(
              "[data-hero-portrait]",
              {
                scale: 0.9,
                yPercent: 5,
                transformOrigin: "50% 100%",
                ease: "none",
              },
              0,
            )
            .to("[data-hero-chip='1']", { y: -54, ease: "none" }, 0)
            .to("[data-hero-chip='2']", { y: -90, ease: "none" }, 0);
        }, root);

        return () => ctx.revert();
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex flex-col overflow-hidden bg-obsidian pt-20 sm:pt-24 lg:min-h-[max(100svh,42rem)] text-ink-light"
    >
      {/* Layered architectural display name behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 flex flex-col items-center gap-[0.035em] text-[min(31vw,15svh,11rem)] select-none lg:absolute lg:inset-x-0 lg:top-24 lg:bottom-48 lg:justify-center lg:text-[min(21vw,calc(57svh_-_10.25rem),19rem)]"
      >
        <div
          data-hero-line-1
          className="overflow-hidden font-hero-display leading-[0.85] font-black tracking-tight whitespace-nowrap text-ink-light uppercase"
        >
          {PROFILE.firstName.split("").map((ch, idx) => (
            <span key={idx} data-hero-letter className="inline-block">
              {ch}
            </span>
          ))}
        </div>
        <div
          data-hero-line-2
          className="hero-stroke overflow-hidden font-hero-display leading-[0.85] font-black tracking-tight whitespace-nowrap uppercase"
        >
          {PROFILE.lastName.split("").map((ch, idx) => (
            <span key={idx} data-hero-letter className="inline-block">
              {ch}
            </span>
          ))}
        </div>
      </div>

      {/* Screen-reader / semantic H1 */}
      <h1 className="sr-only">
        {PROFILE.fullName} — Full-Stack &amp; Mobile Developer
      </h1>

      {/* Main visual stage: portrait + flanking desktop blocks */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-14 sm:px-8 lg:px-14 lg:pb-16">
        {/* Desktop floating role chips (kept well clear of face) */}
        <div
          data-hero-chip="1"
          className="pointer-events-none absolute top-[20%] left-6 xl:left-10 hidden max-w-[220px] text-left lg:block"
        >
          <p className="font-heading text-sm font-bold text-ink-light">
            {PROFILE.pastRole}
          </p>
          <p className="mt-0.5 text-xs text-ink-light-muted">HMIF XVI UMN</p>
        </div>

        <div
          data-hero-chip="2"
          className="pointer-events-none absolute top-[26%] right-6 xl:right-10 hidden max-w-[230px] text-right lg:block"
        >
          <p className="font-heading text-sm font-bold text-ink-light">
            Website Coordinator
          </p>
          <p className="mt-0.5 text-xs text-ink-light-muted">
            PPIF &amp; FUSE IGNITE 2026
          </p>
        </div>

        {/* Center portrait anchored to bottom edge */}
        <div className="pointer-events-none mx-auto -mt-[min(19vw,8svh,6.5rem)] w-[min(88vw,clamp(14rem,calc(65svh_-_11.25rem),26rem))] lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:w-[min(40vw,60svh,32.5rem)]">
          <Image
            data-hero-portrait
            src={PROFILE.photo}
            alt="Aditya Zianur wearing the HMIF varsity jacket"
            width={500}
            height={500}
            loading="eager"
            fetchPriority="high"
            priority
            sizes="(max-width: 640px) 88vw, (max-width: 1023px) 416px, 520px"
            className="h-auto w-full object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
          />
        </div>

        {/* Bottom flanking info + CTAs */}
        <div className="relative z-30 flex flex-col items-center gap-5 border-t border-rule-dark bg-obsidian pt-5 text-center lg:flex-row lg:items-end lg:justify-between lg:border-0 lg:bg-transparent lg:pt-0 lg:text-left">
          <div className="max-w-md lg:max-w-[min(28vw,21rem)]">
            <p className="font-heading text-base leading-snug font-semibold text-balance text-ink-light sm:text-lg">
              {PROFILE.headline}
            </p>
            <p className="mt-2 text-sm text-balance text-ink-light-muted">
              <span className="lg:hidden">{PROFILE.pastRole} at HMIF XVI UMN</span>
              <span className="hidden sm:inline lg:hidden"> · </span>
              <span className="block sm:inline">{PROFILE.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-end">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-crimson-light px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              See the work
            </a>
            <a
              href={PROFILE.resumeHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-rule-dark-strong bg-obsidian-surface/80 px-5 py-2.5 text-sm font-semibold text-ink-light transition-colors hover:border-ink-light hover:bg-obsidian-elevated"
            >
              Résumé (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
