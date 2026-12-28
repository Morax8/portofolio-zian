"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const [index, setIndex] = useState(0);
  const shots = project.screenshots ?? [];
  const lead = project.layout === "lead";
  const compact = !project.layout;
  const mobile = shots.length > 0 && shots[0].height > shots[0].width;
  const action = {
    type: "button" as const,
    "aria-label": `Open details for ${project.title}`,
    "aria-haspopup": "dialog" as const,
    onClick: onOpen,
  };

  return (
    <button
      {...action}
      className={cn(
        "group min-w-0 text-left",
        compact
          ? "flex flex-col overflow-hidden rounded-lg border border-rule-light bg-stone-surface transition-colors hover:border-crimson-light"
          : "grid content-start gap-5",
        lead &&
          "md:col-span-2 lg:grid-cols-[1.8fr_1fr] lg:items-center lg:gap-10",
      )}
    >
      {shots.length > 0 && (
        <span
          data-project-preview
          onMouseMove={(event) => {
            if (
              mobile ||
              shots.length < 2 ||
              !window.matchMedia("(hover: hover) and (pointer: fine)").matches
            )
              return;
            const frame = event.currentTarget.getBoundingClientRect();
            const x = Math.max(0, event.clientX - frame.left);
            setIndex(
              Math.min(
                shots.length - 1,
                Math.floor((x * shots.length) / frame.width),
              ),
            );
          }}
          onMouseLeave={() => setIndex(0)}
          className={cn(
            "relative w-full shrink-0 overflow-hidden",
            !compact && "rounded-lg",
            lead || compact ? "aspect-[2/1]" : "aspect-[1.8]",
            "bg-obsidian",
          )}
        >
          {mobile ? (
            <MobileCover project={project} />
          ) : (
            shots[index] && (
              <>
                {shots.map(
                  (shot, i) =>
                    (i === 0 || i === index) && (
                      <Image
                        key={shot.src}
                        src={shot.src}
                        alt=""
                        fill
                        sizes={
                          lead
                            ? "(min-width: 1024px) 720px, 100vw"
                            : "(min-width: 768px) 560px, 100vw"
                        }
                        className="object-cover object-top"
                      />
                    ),
                )}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 flex gap-1 bg-linear-to-t from-black/70 to-transparent p-3 pt-8",
                    shots.length < 2 && "hidden",
                  )}
                >
                  {shots.map((shot, i) => (
                    <span
                      key={shot.src}
                      className={cn(
                        "h-0.5 flex-1",
                        i === index ? "bg-white" : "bg-white/40",
                      )}
                    />
                  ))}
                </span>
              </>
            )
          )}
        </span>
      )}
      {compact ? (
        <span className="flex w-full flex-1 flex-col p-5">
          <span className="mb-2 flex items-center justify-between font-mono text-xs text-ink-dark-muted">
            {project.year}
            <ArrowUpRight
              aria-hidden
              className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
          <span className="font-heading text-xl leading-tight font-bold tracking-tight group-hover:text-crimson-light">
            {project.title}
          </span>
          {!shots.length && (
            <span className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
              {project.desc}
            </span>
          )}
          <span className="mt-auto pt-4 text-sm text-ink-dark-muted">
            {project.tags.slice(0, 3).join(" · ")}
          </span>
        </span>
      ) : (
        <span className="block">
          {lead && (
            <span className="mb-3 block text-sm font-semibold text-crimson-light">
              Backend development · {project.year}
            </span>
          )}
          <span
            className={cn(
              "flex items-center justify-between gap-3 font-heading font-bold tracking-tight group-hover:text-crimson-light",
              lead ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl",
            )}
          >
            {project.title}
            <ArrowUpRight
              aria-hidden
              className="size-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
          <span className="mt-2 block max-w-prose leading-relaxed text-ink-dark-muted">
            {project.desc}
          </span>
          {project.evidence && (
            <span className="mt-4 block font-medium">{project.evidence}</span>
          )}
          <span className="mt-4 block text-sm text-ink-dark-muted">
            {project.tags.join(" · ")}
          </span>
        </span>
      )}
    </button>
  );
}

function MobileCover({ project }: { project: Project }) {
  const shot = project.screenshots?.[0];
  if (!shot) return null;
  const blume = project.id === "blume";

  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-0 isolate overflow-hidden [container-type:inline-size]",
        blume
          ? "bg-[linear-gradient(120deg,#f3fae6,#c6e6ae_52%,#7ab38c)]"
          : "bg-[radial-gradient(ellipse_at_76%_80%,#ff6842,#c32e1e_48%,#82141b)]",
      )}
    >
      {blume ? (
        <>
          <Image
            src="/projects/blume/blume-flower.png"
            alt=""
            width={1000}
            height={1000}
            className="absolute -right-[15%] -bottom-[65%] w-[82%] rotate-12 opacity-15 mix-blend-multiply"
          />
          <Image
            src="/projects/blume/blume-flower.png"
            alt=""
            width={1000}
            height={1000}
            className="absolute top-[16%] left-[22%] w-[15%] mix-blend-multiply"
          />
          <Image
            src="/projects/blume/blume-wordmark.png"
            alt=""
            width={1020}
            height={840}
            className="absolute top-[20%] left-[4%] w-[51%] mix-blend-multiply [filter:grayscale(1)_brightness(1.25)_contrast(1.4)]"
          />
        </>
      ) : (
        <>
          <span className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_76%_53%,transparent_0_5.5cqw,#ffede12e_5.6cqw_5.8cqw)] [mask-image:linear-gradient(to_right,transparent_20%,black_70%)]" />
          <span className="absolute top-1/2 left-[8%] -translate-y-1/2 text-white">
            <span className="block font-heading text-[13cqw] leading-none font-extrabold tracking-tight">
              S!GAP
            </span>
            <span className="mt-[1cqw] block text-[3.4cqw] font-medium">
              Emergency dispatcher
            </span>
          </span>
        </>
      )}
      <span className="absolute top-[3%] left-[64.5%] h-[94%] rotate-[5deg] rounded-[3.2cqw] bg-[#161619] p-[0.55cqw] shadow-[0_2cqw_4cqw_#170d153d,0_0_0_0.22cqw_#ffffff80] transition-transform duration-500 motion-safe:group-hover:rotate-0">
        <Image
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          sizes="(max-width:640px) 22vw, 110px"
          className="h-full w-auto max-w-none rounded-[2.5cqw]"
        />
      </span>
    </span>
  );
}
