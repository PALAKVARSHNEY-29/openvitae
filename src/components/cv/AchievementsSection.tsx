"use client";

import React from "react";
import { AchievementRecord } from "@/lib/cv-schema";

interface AchievementsSectionProps {
  achievements: AchievementRecord[];
  themeAccent: string;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  achievements,
  themeAccent,
}) => {
  if (!achievements || achievements.length === 0) return null;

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
          Achievements & Activities
        </h2>
      </div>

      <div className="space-y-3">
        {achievements.map((item) => (
          <div key={item.id} className="cv-entry break-inside-avoid text-sm">
            <div className="flex justify-between items-baseline gap-4">
              <div className="font-semibold text-stone-900">
                {item.title}
                {item.category && (
                  <span className="font-normal text-stone-500 text-xs sm:text-sm ml-1.5">
                    ({item.category})
                  </span>
                )}
              </div>
              {item.date && (
                <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                  {item.date}
                </div>
              )}
            </div>

            {item.description && (
              <p className="text-xs sm:text-sm text-stone-700 mt-0.5 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
