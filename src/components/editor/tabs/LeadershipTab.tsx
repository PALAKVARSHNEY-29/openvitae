"use client";

import React from "react";
import { LeadershipRecord } from "@/lib/cv-schema";
import { Plus, Trash2 } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface LeadershipTabProps {
  leadership: LeadershipRecord[];
  onChange: (updated: LeadershipRecord[]) => void;
}

export const LeadershipTab: React.FC<LeadershipTabProps> = ({ leadership, onChange }) => {
  const addRole = () => {
    const newRole: LeadershipRecord = {
      id: generateId("lead"),
      role: "Position / Role Title",
      organization: "Council / Organization",
      period: "",
      description: "",
      highlights: [],
    };
    onChange([...leadership, newRole]);
  };

  const updateRole = (index: number, updated: Partial<LeadershipRecord>) => {
    const list = [...leadership];
    list[index] = { ...list[index], ...updated };
    onChange(list);
  };

  const removeRole = (index: number) => {
    onChange(leadership.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Positions of Responsibility & Leadership</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Student governance, club coordination, and campus responsibility roles.
          </p>
        </div>
        <button
          type="button"
          onClick={addRole}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Role
        </button>
      </div>

      <div className="space-y-3">
        {leadership.map((item, index) => (
          <div
            key={item.id}
            className="p-3 bg-white rounded-lg border border-stone-200 space-y-2.5"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <span className="font-semibold text-stone-900">{item.role || "Untitled Role"}</span>
              <button
                type="button"
                onClick={() => removeRole(index)}
                className="text-stone-400 hover:text-red-600 p-1 rounded"
                title="Delete role"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Role Title
                </label>
                <input
                  type="text"
                  value={item.role}
                  onChange={(e) => updateRole(index, { role: e.target.value })}
                  placeholder="e.g. President, Computer Science Society"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Organization / Body
                </label>
                <input
                  type="text"
                  value={item.organization}
                  onChange={(e) => updateRole(index, { organization: e.target.value })}
                  placeholder="e.g. Student Association"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Period / Tenure
                </label>
                <input
                  type="text"
                  value={item.period || ""}
                  onChange={(e) => updateRole(index, { period: e.target.value })}
                  placeholder="e.g. 2021 – 2022"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Description / Responsibilities
                </label>
                <textarea
                  rows={2}
                  value={item.description || ""}
                  onChange={(e) => updateRole(index, { description: e.target.value })}
                  placeholder="Describe your mandate, duties, and coordination activities..."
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

