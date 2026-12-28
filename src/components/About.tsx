import { ABOUT_PARAGRAPHS, SKILLS } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="relative z-20 bg-stone text-ink-dark">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-14">
        <div className="grid gap-10 border-t border-rule-light-strong py-24 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div>
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              About me
            </h2>
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-5 max-w-prose leading-relaxed text-ink-dark-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h3 className="mb-4 font-heading text-2xl font-bold tracking-tight">
              Skills &amp; tools
            </h3>
            <dl>
              {SKILLS.map(([area, tools]) => (
                <div
                  key={area}
                  className="grid gap-x-4 gap-y-1 border-t border-rule-light py-3 text-[15px] leading-relaxed sm:grid-cols-[7.5rem_1fr]"
                >
                  <dt className="font-semibold">{area}</dt>
                  <dd className="text-pretty text-ink-dark-muted">{tools}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
