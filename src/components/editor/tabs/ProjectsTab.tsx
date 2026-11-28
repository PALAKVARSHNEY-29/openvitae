"use client";

import React from "react";
import { ProjectRecord } from "@/lib/cv-schema";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface ProjectsTabProps {
  projects: ProjectRecord[];
  onChange: (updated: ProjectRecord[]) => void;
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({ projects, onChange }) => {
  const addProject = () => {
    const newProj: ProjectRecord = {
      id: generateId("proj"),
      title: "New Project Title",
      subtitle: "",
      role: "Developer",
      period: "",
      dates: "",
      techStack: "React, TypeScript",
      technologies: ["React", "TypeScript"],
      summary: "",
      description: "",
      highlights: [],
      projectUrl: "",
      repositoryUrl: "",
      liveUrl: "",
    };
    onChange([...projects, newProj]);
  };

  const updateProject = (index: number, updated: Partial<ProjectRecord>) => {
    const list = [...projects];
    list[index] = { ...list[index], ...updated };
    onChange(list);
  };

  const removeProject = (index: number) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  const moveProject = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= projects.length) return;
    const list = [...projects];
    const temp = list[index];
    list[index] = list[target];
    list[target] = temp;
    onChange(list);
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Academic & Software Projects</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Add full-stack apps, systems coursework, and algorithmic projects.
          </p>
        </div>
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="p-4 border border-dashed border-stone-300 rounded-lg text-center text-stone-500 bg-stone-50/50 space-y-2">
          <p className="font-medium text-stone-700">No projects added yet.</p>
          <p className="text-[11px] text-stone-500 max-w-sm mx-auto">
            Click &ldquo;Add Project&rdquo; to showcase your software work, GitHub code repositories, and technical stack.
          </p>
          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-stone-800 text-white rounded text-xs font-medium hover:bg-stone-900 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Add First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((proj, index) => (
            <div
              key={proj.id}
              className="p-3.5 bg-white rounded-lg border border-stone-200 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <div className="font-bold text-stone-900 text-sm">
                  {proj.title || "Untitled Project"}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveProject(index, "up")}
                    className="p-1 text-stone-400 hover:text-stone-700 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={index === projects.length - 1}
                    onClick={() => moveProject(index, "down")}
                    className="p-1 text-stone-400 hover:text-stone-700 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(index)}
                    className="p-1 text-stone-400 hover:text-red-600 ml-1"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => updateProject(index, { title: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Role / Subtitle
                  </label>
                  <input
                    type="text"
                    value={proj.role || ""}
                    onChange={(e) => updateProject(index, { role: e.target.value })}
                    placeholder="e.g. Lead Developer / Coursework Project"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Dates / Period
                  </label>
                  <input
                    type="text"
                    value={proj.dates || ""}
                    onChange={(e) => updateProject(index, { dates: e.target.value })}
                    placeholder="e.g. Nov 2024 – Jan 2025"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Technologies (comma separated)
                  </label>
                  <input
                    type="text"
                    value={(proj.technologies || []).join(", ")}
                    onChange={(e) =>
                      updateProject(index, {
                        technologies: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="e.g. Java, MySQL, OpenMP, React"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    GitHub Repository URL
                  </label>
                  <input
                    type="url"
                    value={proj.repositoryUrl || ""}
                    onChange={(e) => updateProject(index, { repositoryUrl: e.target.value })}
                    placeholder="https://github.com/username/project"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={proj.liveUrl || ""}
                    onChange={(e) => updateProject(index, { liveUrl: e.target.value })}
                    placeholder="https://project-demo.com"
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                    Project Description
                  </label>
                  <textarea
                    rows={2}
                    value={proj.description || ""}
                    onChange={(e) => updateProject(index, { description: e.target.value })}
                    placeholder="Describe what the system does, core algorithms implemented, and architecture..."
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

