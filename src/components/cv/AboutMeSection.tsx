"use client";

import React from "react";
import { Profile } from "@/lib/cv-schema";

interface AboutMeSectionProps {
  profile: Profile;
  themeAccent: string;
}

export const AboutMeSection: React.FC<AboutMeSectionProps> = ({
  profile,
  themeAccent,
}) => {
  if (!profile.showSummary || !profile.summary?.trim()) {
    return null;
  }

  return (
    <section className="mb-5 cv-entry break-inside-avoid">
      <div
        className="cv-section-heading border-b-2 pb-1 mb-2.5 flex items-center justify-between"
        style={{ borderColor: themeAccent }}
      >
        <h2
          className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-900"
          style={{ color: themeAccent }}
        >
          Profile
        </h2>
      </div>
      <p className="text-sm leading-relaxed text-stone-800 text-justify font-sans">
        {profile.summary.trim()}
      </p>
    </section>
  );
};
