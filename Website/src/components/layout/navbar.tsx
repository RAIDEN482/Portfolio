"use client";

/**
 * navbar.tsx
 * ----------------------------------------------------------------------------
 * Fixed top navigation. Becomes a glass panel once the user scrolls past
 * the hero, and collapses into a full-screen menu on mobile. Section links
 * are numbered (01–05) — a deliberate structural device since the sections
 * genuinely are an ordered sequence of the page's content.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div
          className={cn(
            "container-edge mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500",
            scrolled ? "glass px-5 py-2.5" : "px-0 py-0"
          )}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#top");
            }}
            data-cursor="link"
            className="font-display text-sm font-semibold tracking-tight text-[var(--color-ink)]"
          >
            {profile.initials}
            <span className="text-[var(--color-accent-2)]">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                data-cursor="link"
                className="group flex items-center gap-1.5 font-mono text-xs text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
              >
                <span className="text-[var(--color-accent-2)]">{item.index}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              data-cursor="link"
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-[var(--color-void)]"
          >
            <div className="container-edge flex items-center justify-between py-6">
              <span className="font-display text-sm font-semibold text-[var(--color-ink)]">
                {profile.initials}.
              </span>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <nav className="container-edge flex flex-1 flex-col justify-center gap-2">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-4 border-b border-[var(--color-border)] py-5 font-display text-4xl font-medium text-[var(--color-ink)]"
                >
                  <span className="font-mono text-base text-[var(--color-accent-2)]">
                    {item.index}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="container-edge py-8 font-mono text-xs text-[var(--color-ink-faint)]">
              {profile.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
