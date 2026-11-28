"use client";

import React, { useState } from "react";
import { SkillCategory, SkillItem } from "@/lib/cv-schema";
import { Plus, Trash2, Tag } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface SkillsTabProps {
  skills: SkillCategory[];
  onChange: (updated: SkillCategory[]) => void;
}

export const SkillsTab: React.FC<SkillsTabProps> = ({ skills, onChange }) => {
  const [newSkillText, setNewSkillText] = useState<{ [categoryId: string]: string }>({});

  const updateCategoryName = (catIndex: number, newName: string) => {
    const list = [...skills];
    list[catIndex] = { ...list[catIndex], categoryName: newName };
    onChange(list);
  };

  const addSkillItem = (catIndex: number) => {
    const cat = skills[catIndex];
    const text = (newSkillText[cat.id] || "").trim();
    if (!text) return;

    const list = [...skills];
    const newItem: SkillItem = { name: text, level: "", description: "", categoryTag: "" };
    const updatedItems = [...cat.items, newItem];
    list[catIndex] = { ...cat, items: updatedItems };
    onChange(list);
    setNewSkillText({ ...newSkillText, [cat.id]: "" });
  };

  const removeSkillItem = (catIndex: number, itemIndex: number) => {
    const list = [...skills];
    const cat = list[catIndex];
    const updatedItems = cat.items.filter((_, i) => i !== itemIndex);
    list[catIndex] = { ...cat, items: updatedItems };
    onChange(list);
  };

  const updateSkillItem = (
    catIndex: number,
    itemIndex: number,
    updated: Partial<SkillItem>
  ) => {
    const list = [...skills];
    const cat = list[catIndex];
    const items = [...cat.items];
    const current = items[itemIndex];
    const obj: SkillItem =
      typeof current === "string"
        ? { name: current, level: "", description: "", categoryTag: "" }
        : {
            name: current.name,
            level: current.level || "",
            description: current.description || "",
            categoryTag: current.categoryTag || "",
          };
    const updatedItem: SkillItem = {
      name: updated.name !== undefined ? updated.name : obj.name,
      level: updated.level !== undefined ? updated.level : obj.level,
      description: updated.description !== undefined ? updated.description : obj.description,
      categoryTag: updated.categoryTag !== undefined ? updated.categoryTag : obj.categoryTag,
    };
    items[itemIndex] = updatedItem;
    list[catIndex] = { ...cat, items };
    onChange(list);
  };

  const addCategory = () => {
    const newCat: SkillCategory = {
      id: generateId("skill-cat"),
      categoryName: "New Skill Group",
      description: "",
      items: [],
    };
    onChange([...skills, newCat]);
  };

  const removeCategory = (catIndex: number) => {
    onChange(skills.filter((_, i) => i !== catIndex));
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Skills & Quantitative Foundations</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Structured knowledge groups. No arbitrary percentages or skill rating bars.
          </p>
        </div>
        <button
          type="button"
          onClick={addCategory}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Category
        </button>
      </div>

      <div className="space-y-4">
        {skills.map((category, catIndex) => (
          <div
            key={category.id}
            className="p-3 bg-white rounded-lg border border-stone-200 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-2">
              <div className="flex items-center gap-1.5 flex-1">
                <Tag className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <input
                  type="text"
                  value={category.categoryName}
                  onChange={(e) => updateCategoryName(catIndex, e.target.value)}
                  className="font-semibold text-stone-900 border-b border-transparent hover:border-stone-300 focus:border-stone-800 focus:outline-none px-1 py-0.5 text-xs w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => removeCategory(catIndex)}
                className="text-stone-400 hover:text-red-600 p-1 rounded"
                title="Delete category"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* List of skills in this category */}
            <div className="flex flex-wrap gap-1.5">
              {category.items.map((item, itemIndex) => {
                const name = typeof item === "string" ? item : item.name;
                const level = typeof item === "string" ? "" : item.level;

                return (
                  <div
                    key={itemIndex}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-stone-100 border border-stone-200 text-stone-800 text-xs"
                  >
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => updateSkillItem(catIndex, itemIndex, { name: e.target.value })}
                      className="bg-transparent border-none focus:outline-none font-medium text-xs max-w-[130px]"
                    />
                    {level && (
                      <input
                        type="text"
                        value={level}
                        onChange={(e) => updateSkillItem(catIndex, itemIndex, { level: e.target.value })}
                        placeholder="lvl"
                        title="Proficiency label (optional)"
                        className="bg-transparent border-none focus:outline-none text-[10px] text-stone-500 italic max-w-[50px]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => removeSkillItem(catIndex, itemIndex)}
                      className="text-stone-400 hover:text-stone-700 ml-0.5"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Add new skill inline */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={newSkillText[category.id] || ""}
                onChange={(e) => setNewSkillText({ ...newSkillText, [category.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkillItem(catIndex);
                  }
                }}
                placeholder="Add skill (e.g. C++, PyTorch, Docker) and press Enter..."
                className="flex-1 px-2.5 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => addSkillItem(catIndex)}
                className="px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded font-medium text-xs shrink-0"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
