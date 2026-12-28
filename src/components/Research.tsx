import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  FEATURED_RESEARCH as featured,
  RESEARCH,
  type ResearchItem,
} from "@/lib/data";

function Study({
  item,
  highlight = false,
}: {
  item: ResearchItem;
  highlight?: boolean;
}) {
  const muted = highlight ? "text-ink-light-muted" : "text-ink-dark-muted";
  const accent = highlight ? "text-crimson-bright" : "text-crimson-light";

  return (
    <div className={highlight ? "min-w-0" : "contents"}>
      <p className={`text-sm font-semibold ${accent}`}>
        {highlight && "Featured research · "}
        {item.field}
      </p>
      <h3
        className={`mt-2 font-heading font-bold tracking-tight text-balance ${highlight ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
      >
        {item.title}
      </h3>
      <p className={`mt-2 text-sm ${muted}`}>
        Unpublished · Team of {item.teamSize}
      </p>
      <p className="mt-5 max-w-xl leading-relaxed">{item.summary}</p>
      <p className={`mt-4 text-sm ${muted}`}>{item.tags.join(" · ")}</p>
      <div className="relative mt-3">
        {item.repoUrl && (
          <a
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`absolute top-0 right-0 inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-semibold hover:underline ${accent}`}
          >
            GitHub<span className="sr-only"> repository for {item.title}</span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        )}
        <details className="group">
          <summary
            className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-semibold hover:underline [&::-webkit-details-marker]:hidden ${accent}`}
          >
            <span className="group-open:hidden">View research</span>
            <span className="hidden group-open:inline">Hide details</span>
            <span className="sr-only"> for {item.title}</span>
            <ChevronDown
              aria-hidden="true"
              size={16}
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="max-w-xl space-y-3 pt-1 text-[15px] leading-relaxed">
            <p>{item.method}</p>
            <p>{item.outcome}</p>
          </div>
        </details>
      </div>
    </div>
  );
}

function ValidationResults() {
  return (
    <figure className="border-t border-rule-dark-strong pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
      <figcaption>
        <span className="block font-heading text-5xl font-bold tracking-tight sm:text-6xl">
          {featured.accuracy}
        </span>
        <span className="text-sm text-ink-light-muted">
          Validation accuracy across {featured.images} images
        </span>
      </figcaption>
      <p className="mt-6 mb-4 text-sm font-semibold">
        F1 scores for the five largest validation classes
      </p>
      <ul className="space-y-3 text-sm">
        {featured.scores.map(({ label, f1 }) => (
          <li
            key={label}
            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[1fr_1fr_auto]"
          >
            <span>{label}</span>
            <span
              aria-hidden="true"
              className="col-span-2 row-start-2 h-1.5 overflow-hidden rounded-full bg-obsidian-elevated sm:col-span-1 sm:col-start-2 sm:row-start-1"
            >
              <span
                className="block h-full rounded-full bg-crimson-bright"
                style={{ width: `${f1 * 100}%` }}
              />
            </span>
            <span className="font-mono text-xs tabular-nums">
              {f1.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function Research() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-40 border-t border-rule-light bg-stone pt-24 pb-28 text-ink-dark sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-14">
        <p className="text-sm font-semibold text-crimson-light">
          Academic work at UMN
        </p>
        <h2
          id="research-heading"
          className="mt-3 font-heading text-[clamp(1.75rem,8.6vw,2.5rem)] leading-none font-extrabold tracking-tight sm:text-6xl"
        >
          Selected Research
        </h2>
        <article className="mt-9 grid items-start gap-7 rounded-2xl bg-obsidian p-5 text-ink-light sm:p-9 lg:grid-cols-2 lg:gap-10 lg:p-12">
          <Study item={featured} highlight />
          <ValidationResults />
        </article>
        <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-y-0">
          {RESEARCH.map((item) => (
            <article
              key={item.title}
              className="border-t border-rule-light-strong pt-6 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:items-start"
            >
              <Study item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
