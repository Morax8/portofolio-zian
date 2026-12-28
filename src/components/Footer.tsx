import { NAV_LINKS, PROFILE } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-50 border-t border-rule-dark bg-obsidian text-ink-light">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-xs bg-crimson"
                aria-hidden="true"
              />
              <span className="font-heading text-sm font-bold text-ink-light">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-light-muted">
              Full-stack engineer and applied ML researcher. Building real-time
              platforms and clean web systems.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-2">
            <span className="mb-1 text-xs font-semibold text-ink-light-muted">
              Sections
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-light-muted transition-colors hover:text-ink-light"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-2 text-sm text-ink-light-muted">
            <p className="text-xs font-semibold">Availability</p>
            <p>
              Based in{" "}
              <span className="font-medium text-ink-light">
                {PROFILE.location}
              </span>
            </p>
            <p>Open for freelance, contract, and engineering roles.</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-rule-dark pt-6 text-xs text-ink-light-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {year} {PROFILE.name}. All rights reserved.
          </span>
          <a
            href="#top"
            className="font-medium text-ink-light-muted transition-colors hover:text-ink-light"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
