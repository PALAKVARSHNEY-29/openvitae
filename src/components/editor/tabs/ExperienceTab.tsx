"use client";

import React from "react";
import { ExperienceRecord } from "@/lib/cv-schema";
import { Plus, Trash2 } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface ExperienceTabProps {
  experience: ExperienceRecord[];
  onChange: (updated: ExperienceRecord[]) => void;
}

export const ExperienceTab: React.FC<ExperienceTabProps> = ({ experience, onChange }) => {
  const addExperience = () => {
    const newExp: ExperienceRecord = {
      id: generateId("exp"),
      role: "Software Engineering Intern",
      organization: "Company / Lab Name",
      location: "",
      period: "",
      type: "internship",
      description: "",
      highlights: [],
    };
    onChange([...experience, newExp]);
  };

  const updateExp = (index: number, updated: Partial<ExperienceRecord>) => {
    const list = [...experience];
    list[index] = { ...list[index], ...updated };
    onChange(list);
  };

  const removeExp = (index: number) => {
    onChange(experience.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Internships & Work Experience</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Industry internships, academic research fellowships, or volunteering roles.
          </p>
        </div>
        <button
          type="button"
          onClick={addExperience}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="p-4 border border-dashed border-stone-300 rounded-lg text-center text-stone-500 bg-stone-50/50 space-y-2">
          <p className="font-medium text-stone-700">No work experience added.</p>
          <p className="text-[11px] text-stone-500 max-w-sm mx-auto">
            Experience starts empty and will not appear on your printed CV until you add entries.
          </p>
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-800 text-white rounded text-xs font-medium hover:bg-stone-900 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Add First Internship
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className="p-3.5 bg-white rounded-lg border border-stone-200 space-y-2.5"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="font-semibold text-stone-900">{exp.role || "Untitled Position"}</span>
                <button
                  type="button"
                  onClick={() => removeExp(index)}
                  className="text-stone-400 hover:text-red-600 p-1 rounded"
                  title="Delete experience"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Role / Position Title
                  </label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExp(index, { role: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    value={exp.organization}
                    onChange={(e) => updateExp(index, { organization: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Period / Dates
                  </label>
                  <input
                    type="text"
                    value={exp.period || ""}
                    onChange={(e) => updateExp(index, { period: e.target.value })}
                    placeholder="e.g. June 2024 – August 2024"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={exp.location || ""}
                    onChange={(e) => updateExp(index, { location: e.target.value })}
                    placeholder="e.g. Remote / New Delhi, India"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Description & Key Deliverables
                  </label>
                  <textarea
                    rows={2}
                    value={exp.description || ""}
                    onChange={(e) => updateExp(index, { description: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

