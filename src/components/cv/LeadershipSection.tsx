"use client";

import React from "react";
import { LeadershipRecord } from "@/lib/cv-schema";

interface LeadershipSectionProps {
  leadership: LeadershipRecord[];
  themeAccent: string;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({
  leadership,
  themeAccent,
}) => {
  if (!leadership || leadership.length === 0) return null;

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
          Leadership & Responsibility
        </h2>
      </div>

      <div className="space-y-3">
        {leadership.map((item) => (
          <div key={item.id} className="cv-entry break-inside-avoid text-sm">
            <div className="flex justify-between items-baseline gap-4">
              <div className="font-semibold text-stone-900">
                <span>{item.role}</span>
                {item.organization && (
                  <span className="font-normal text-stone-600 text-xs sm:text-sm ml-1.5">
                    — {item.organization}
                  </span>
                )}
              </div>
              {item.period && (
                <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                  {item.period}
                </div>
              )}
            </div>

            {item.description && (
              <p className="text-xs sm:text-sm text-stone-700 mt-0.5 leading-relaxed">
                {item.description}
              </p>
            )}

            {item.highlights && item.highlights.length > 0 && (
              <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1 space-y-0.5">
                {item.highlights.map((h, i) => (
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
