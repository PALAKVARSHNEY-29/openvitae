"use client";

import React from "react";
import { AchievementRecord } from "@/lib/cv-schema";
import { Plus, Trash2 } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface AchievementsTabProps {
  achievements: AchievementRecord[];
  onChange: (updated: AchievementRecord[]) => void;
}

export const AchievementsTab: React.FC<AchievementsTabProps> = ({
  achievements,
  onChange,
}) => {
  const addAchievement = () => {
    const newAch: AchievementRecord = {
      id: generateId("ach"),
      title: "New Activity / Achievement",
      category: "Sports / Co-curricular",
      type: "participation",
      date: "",
      description: "",
    };
    onChange([...achievements, newAch]);
  };

  const updateAch = (index: number, updated: Partial<AchievementRecord>) => {
    const list = [...achievements];
    list[index] = { ...list[index], ...updated };
    onChange(list);
  };

  const removeAch = (index: number) => {
    onChange(achievements.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Achievements & Activities</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Sports achievements, cultural events, and co-curricular participation.
          </p>
        </div>
        <button
          type="button"
          onClick={addAchievement}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Activity
        </button>
      </div>

      <div className="space-y-3">
        {achievements.map((item, index) => (
          <div
            key={item.id}
            className="p-3 bg-white rounded-lg border border-stone-200 space-y-2.5"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <span className="font-semibold text-stone-900">{item.title || "Untitled Activity"}</span>
              <button
                type="button"
                onClick={() => removeAch(index)}
                className="text-stone-400 hover:text-red-600 p-1 rounded"
                title="Delete activity"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Activity / Achievement Title
                </label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateAch(index, { title: e.target.value })}
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Result Distinction Type
                </label>
                <select
                  value={item.type}
                  onChange={(e) =>
                    updateAch(index, {
                      type: e.target.value as "team-achievement" | "individual-achievement" | "participation",
                    })
                  }
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs bg-white focus:ring-1 focus:ring-stone-700 focus:outline-none"
                >
                  <option value="team-achievement">Team Victory / Team Achievement</option>
                  <option value="individual-achievement">Individual 2nd / Ranked Position</option>
                  <option value="participation">Participation Record</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Category
                </label>
                <input
                  type="text"
                  value={item.category || ""}
                  onChange={(e) => updateAch(index, { category: e.target.value })}
                  placeholder="e.g. Sports / Cultural / National Initiative"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Date
                </label>
                <input
                  type="text"
                  value={item.date || ""}
                  onChange={(e) => updateAch(index, { date: e.target.value })}
                  placeholder="e.g. February 2023"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Description
                </label>
                <input
                  type="text"
                  value={item.description || ""}
                  onChange={(e) => updateAch(index, { description: e.target.value })}
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

