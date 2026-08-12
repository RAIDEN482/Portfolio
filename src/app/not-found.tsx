import Link from "next/link";

/**
 * not-found.tsx
 * ----------------------------------------------------------------------------
 * Custom 404 page, styled to match the rest of the site rather than
 * defaulting to a plain unstyled error page.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[var(--color-void)] px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent-2)]">
        404
      </p>
      <h1 className="font-display text-4xl font-medium text-[var(--color-ink)] md:text-6xl">
        Page not <span className="text-gradient">found</span>
      </h1>
      <p className="max-w-md text-[var(--color-ink-muted)]">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-[var(--color-ink)] px-7 py-3.5 text-sm font-medium text-[var(--color-void)] transition-opacity hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  );
}
