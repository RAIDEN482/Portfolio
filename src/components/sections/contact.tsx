"use client";

/**
 * contact.tsx
 * ----------------------------------------------------------------------------
 * Closing section: a simple contact form (client-side only — wire up to a
 * real email/API endpoint of your choice, see README) alongside direct
 * contact details and social links. Large display type echoes the hero to
 * bookend the page.
 */

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { AnimatedSection } from "@/components/ui/animated-section";
import { MagneticButton } from "@/components/ui/magnetic-button";

type Status = "idle" | "sending" | "sent" | "error";

const MESSAGE_MAX_LENGTH = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  // Honeypot: a field real users never see or fill in (hidden off-screen,
  // not just `display: none`, so it still reads naturally to screen
  // readers as absent). Bots that auto-fill every input will trip it.
  const [honeypot, setHoneypot] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    if (name === "message" && value.length > MESSAGE_MAX_LENGTH) return;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    // Silently drop honeypot submissions instead of showing an error —
    // no need to tip off a bot that it was caught.
    if (honeypot) return;

    if (!EMAIL_PATTERN.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.message.trim().length < 10) {
      setError("Message is a little short — a few more details would help.");
      return;
    }

    setStatus("sending");

    try {
      // Formspree endpoint — replace YOUR_FORM_ID with your real 8-char form ID
      // from formspree.io. Free tier handles up to 50 submissions/month.
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        const data = await res.json();
        setError(
          data?.errors?.[0]?.message ??
          "Something went wrong. Please try emailing me directly."
        );
        setStatus("error");
      }
    } catch {
      setError("Network error — please try again or email me directly.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="container-edge relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-accent-2)]">06</span>
            <span className="h-px flex-1 max-w-16 bg-[var(--color-border-strong)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              Contact
            </span>
          </div>
        </AnimatedSection>

        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          {/* Left: heading + direct info */}
          <div>
            <AnimatedSection>
              <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight text-[var(--color-ink)]">
                Let&apos;s build
                <br />
                <span className="text-gradient">something good.</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--color-ink-muted)]">
                Whether it&apos;s a video project, a brand identity, or a
                technical problem that needs solving — I&apos;d love to hear
                about it.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.25}>
              <div className="mt-10 flex flex-col gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="link"
                  className="group flex w-fit items-center gap-2 font-display text-xl text-[var(--color-ink)] md:text-2xl"
                >
                  {profile.email}
                  <ArrowUpRight
                    size={20}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
                  {profile.availability}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.35}>
              <div className="mt-12 flex flex-wrap gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      data-cursor="link"
                      data-cursor-label={social.label}
                      className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-ink)]"
                    >
                      <Icon size={15} />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: contact form */}
          <AnimatedSection delay={0.15}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Honeypot field — hidden from real users, catches bots that
                  auto-fill every input. `aria-hidden` + `tabIndex={-1}` +
                  off-screen positioning keeps it out of the tab order and
                  away from screen readers, unlike a bare `display: none`
                  which some bots skip filling in. */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden"
              >
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="name"
                  className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-faint)]"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full border-b border-[var(--color-border)] bg-transparent py-3 text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-accent-2)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-faint)]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border-b border-[var(--color-border)] bg-transparent py-3 text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-accent-2)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-mono text-xs uppercase tracking-wider text-[var(--color-ink-faint)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  maxLength={MESSAGE_MAX_LENGTH}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none border-b border-[var(--color-border)] bg-transparent py-3 text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-ink-faint)] focus:border-[var(--color-accent-2)]"
                />
                <span className="self-end font-mono text-[11px] text-[var(--color-ink-faint)]">
                  {form.message.length}/{MESSAGE_MAX_LENGTH}
                </span>
              </div>

              {error && (
                <p role="alert" className="text-sm text-[var(--color-accent-warm)]">
                  {error}
                </p>
              )}

              <div className="mt-3">
                <MagneticButton
                  as="button"
                  type="submit"
                  disabled={status === "sending"}
                  cursorLabel="Send"
                  className="w-full justify-center gap-2 bg-[var(--color-ink)] text-[var(--color-void)] disabled:opacity-60 sm:w-auto"
                >
                  {status === "idle" && (
                    <>
                      Send Message <Send size={15} />
                    </>
                  )}
                  {status === "sending" && "Sending..."}
                  {status === "sent" && "Message sent ✓"}
                  {status === "error" && (
                    <>
                      Try again <Send size={15} />
                    </>
                  )}
                </MagneticButton>
              </div>

              {status === "sent" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-[var(--color-accent-2)]"
                >
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </motion.p>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}