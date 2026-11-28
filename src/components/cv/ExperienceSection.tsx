"use client";

import React from "react";
import { ExperienceRecord } from "@/lib/cv-schema";

interface ExperienceSectionProps {
  experience: ExperienceRecord[];
  themeAccent: string;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experience,
  themeAccent,
}) => {
  if (!experience || experience.length === 0) return null;

  return (
    <section className="mb-5 cv-entry break-inside-avoid">
      <div
        className="cv-section-heading border-b-2 pb-1 mb-3.5 flex items-center justify-between"
        style={{ borderColor: themeAccent }}
      >
        <h2
          className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-900"
          style={{ color: themeAccent }}
        >
          Experience & Internships
        </h2>
      </div>

      <div className="space-y-4">
        {experience.map((exp) => (
          <div key={exp.id} className="cv-entry break-inside-avoid text-sm">
            <div className="flex justify-between items-baseline gap-4">
              <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                <span>{exp.role}</span>
                {exp.organization && (
                  <span className="font-normal text-stone-600 text-xs sm:text-sm ml-1.5">
                    — {exp.organization}
                  </span>
                )}
                {exp.location && (
                  <span className="font-normal text-stone-500 text-xs ml-1.5">
                    ({exp.location})
                  </span>
                )}
              </div>
              {exp.period && (
                <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                  {exp.period}
                </div>
              )}
            </div>

            {exp.description && (
              <p className="text-xs sm:text-sm text-stone-800 mt-1 leading-relaxed">
                {exp.description}
              </p>
            )}

            {exp.highlights && exp.highlights.length > 0 && (
              <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1 space-y-0.5">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
