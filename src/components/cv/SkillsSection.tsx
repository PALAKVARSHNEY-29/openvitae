"use client";

import React from "react";
import { SkillCategory } from "@/lib/cv-schema";

interface SkillsSectionProps {
  skills: SkillCategory[];
  themeAccent: string;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills,
  themeAccent,
}) => {
  if (!skills || skills.length === 0) return null;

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
          Technical & Quantitative Skills
        </h2>
      </div>

      <div className="space-y-2 text-sm leading-relaxed text-stone-800">
        {skills.map((category) => {
          if (!category.items || category.items.length === 0) return null;

          // Format items into clean text with optional level/description
          const formattedItems = category.items.map((item) => {
            if (typeof item === "string") return item;
            const name = item.name.trim();
            const level = item.level?.trim();
            if (level) {
              return `${name} (${level})`;
            }
            return name;
          });

          return (
            <div
              key={category.id}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 leading-relaxed"
            >
              <div className="font-semibold text-stone-900 min-w-[220px] max-w-[260px] shrink-0">
                {category.categoryName}:
              </div>
              <div className="flex-1 text-stone-800">
                {formattedItems.join(", ")}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
