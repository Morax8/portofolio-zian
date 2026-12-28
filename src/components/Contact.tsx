"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { PROFILE, SOCIALS } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

const SOCIAL_ICON = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
} as const;

type SubmitState = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const fireToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      fireToast("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      fireToast("Copy failed, please select manually");
    }
  };

  const mailtoFallback = () => {
    fireToast("Opening your mail client...");
    const subject = encodeURIComponent(`Portfolio contact: ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n${form.name} (${form.email})`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setErrorMsg(null);
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (res.ok) {
        setStatus("sent");
        fireToast("Message sent, talk soon");
        window.setTimeout(() => {
          setStatus("idle");
          setForm({ name: "", email: "", message: "" });
        }, 2400);
        return;
      }

      if (res.status >= 500 || res.status === 503) {
        mailtoFallback();
        return;
      }

      const msg = data.error ?? "Could not send message. Please try again.";
      setStatus("error");
      setErrorMsg(msg);
      fireToast(msg);
    } catch {
      mailtoFallback();
    }
  };

  return (
    <section
      id="contact"
      className="relative z-50 bg-obsidian pt-24 pb-20 text-ink-light sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-14">
        <div className="max-w-3xl">
          <h2 className="mt-3 font-heading text-4xl leading-[0.98] font-extrabold tracking-tight text-ink-light sm:text-6xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-light-muted sm:text-lg">
            I’m open to freelance projects, engineering roles and research
            collaborations.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: direct channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="border-t border-rule-dark pt-6">
                <p className="text-xs font-semibold text-ink-light-muted">
                  Direct email
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-2 block font-heading text-lg font-bold break-all text-ink-light hover:underline"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-rule-dark-strong bg-obsidian px-4 py-2 text-sm font-semibold text-ink-light transition-colors hover:border-crimson hover:text-crimson"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-crimson"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 px-1 text-sm text-ink-light-muted">
                <MapPin
                  className="h-4 w-4 shrink-0 text-crimson"
                  aria-hidden="true"
                />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="border-t border-rule-dark pt-6">
              <p className="mb-3 text-xs font-semibold text-ink-light-muted">
                Elsewhere
              </p>
              <div className="space-y-2">
                {SOCIALS.filter((social) => social.icon !== "mail").map(
                  (social) => {
                    const Icon = SOCIAL_ICON[social.icon];
                    const isExternal = social.href.startsWith("http");
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex min-h-12 items-center justify-between gap-4 border-b border-rule-dark py-3 text-sm transition-colors hover:border-rule-dark-strong hover:bg-obsidian-surface"
                      >
                        <span className="inline-flex items-center gap-3 font-semibold text-ink-light">
                          <Icon
                            className="h-4 w-4 text-crimson"
                            aria-hidden="true"
                          />
                          <span>{social.label}</span>
                        </span>
                        <span className="truncate text-ink-light-muted">
                          {social.handle}
                        </span>
                      </a>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          {/* Right: working Resend form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-rule-dark pt-6 lg:col-span-7"
          >
            <h3 className="font-heading text-xl font-bold text-ink-light">
              Send a message
            </h3>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-ink-light"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="h-12 w-full rounded-md border border-rule-dark-strong bg-obsidian px-4 text-sm text-ink-light placeholder:text-ink-light-muted/65 transition-colors focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-ink-light"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-md border border-rule-dark-strong bg-obsidian px-4 text-sm text-ink-light placeholder:text-ink-light-muted/65 transition-colors focus:border-crimson focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-ink-light"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell me about the project, role, or timeline."
                  className="w-full resize-y rounded-md border border-rule-dark-strong bg-obsidian p-4 text-sm text-ink-light placeholder:text-ink-light-muted/65 transition-colors focus:border-crimson focus:outline-none"
                />
              </div>

              {status === "error" && errorMsg && (
                <p
                  role="alert"
                  className="text-sm font-medium text-crimson-bright"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-crimson-light px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" && <span>Sending...</span>}
                {status === "sent" && (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message sent</span>
                  </>
                )}
                {(status === "idle" || status === "error") && (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed right-6 bottom-6 z-50 rounded-full border border-rule-dark-strong bg-obsidian-elevated px-5 py-3 text-sm font-medium text-ink-light shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
