"use client";

/**
 * profile-photo.tsx
 * ----------------------------------------------------------------------------
 * Renders the profile photo from `profile.photo` (src/lib/data.ts). Since a
 * real photo may not be uploaded yet, this gracefully falls back to a
 * gradient + initials placeholder if the image fails to load — so the site
 * never shows a broken image icon, before or after you add your photo.
 */

import { useState } from "react";
import Image from "next/image";
import { profile } from "@/lib/data";

export function ProfilePhoto({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  const wrapperClass = `relative w-[280px] shrink-0 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] ${className ?? ""}`;

  if (failed) {
    return (
      <div
        className={`flex aspect-[4/5] w-[280px] shrink-0 items-center justify-center rounded-3xl border border-[var(--color-border)]`}
        style={{ background: "var(--gradient-signature)" }}
      >
        <span className="font-display text-5xl font-semibold text-white/90">
          {profile.initials}
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      {/* Fixed aspect ratio box — photo never stretches or shrinks */}
      <div className="aspect-[4/5] w-full">
        <Image
          src={profile.photo}
          alt={profile.name}
          fill
          sizes="280px"
          className="object-cover grayscale-[15%] transition-all duration-700 hover:grayscale-0"
          onError={() => setFailed(true)}
          priority
        />
      </div>
    </div>
  );
}
