/**
 * footer.tsx
 * ----------------------------------------------------------------------------
 * Closing strip: a professional sign-off, the year, and a quick repeat of
 * the social links for anyone who scrolled straight to the bottom.
 */

import { profile, socials } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="container-edge border-t border-[var(--color-border)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-mono text-xs text-[var(--color-ink-faint)]">
          © {year} {profile.name}. Designed & built with intent, from Dhaka.
        </p>

        <div className="flex items-center gap-5">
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
                aria-label={social.label}
                className="text-[var(--color-ink-faint)] transition-colors hover:text-[var(--color-ink)]"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
