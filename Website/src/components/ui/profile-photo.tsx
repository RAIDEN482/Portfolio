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

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-3xl border border-[var(--color-border)] ${className ?? ""}`}
        style={{ background: "var(--gradient-signature)" }}
      >
        <span className="font-display text-5xl font-semibold text-white/90">
          {profile.initials}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] ${className ?? ""}`}
    >
      <Image
        src={profile.photo}
        alt={profile.name}
        fill
        sizes="(max-width: 768px) 80vw, 360px"
        className="object-cover grayscale-[15%] transition-all duration-700 hover:grayscale-0"
        onError={() => setFailed(true)}
        priority
      />
    </div>
  );
}
