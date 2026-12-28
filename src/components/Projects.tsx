"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { useSmoothScroll } from "./SmoothScroll";
import { ProjectCard } from "./projects/ProjectCard";
import { ProjectModal } from "./projects/ProjectModal";

export function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    if (active === null) return;
    pause();
    return resume;
  }, [active, pause, resume]);

  return (
    <section
      id="projects"
      className="relative z-20 -mt-6 rounded-t-3xl bg-stone pt-24 pb-16 text-ink-dark sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-14">
        <h2 className="font-heading text-[clamp(2rem,10vw,3rem)] leading-none font-extrabold tracking-tight sm:text-7xl">
          Selected work
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {PROJECTS.map(
            (project, i) =>
              project.layout && (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={() => setActive(i)}
                />
              ),
          )}
        </div>
        <h3 className="mt-16 mb-5 font-heading text-3xl font-bold tracking-tight">
          More projects
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map(
            (project, i) =>
              !project.layout && (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={() => setActive(i)}
                />
              ),
          )}
        </div>
      </div>
      <AnimatePresence>
        {active !== null && (
          <ProjectModal
            project={PROJECTS[active]}
            order={active + 1}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
