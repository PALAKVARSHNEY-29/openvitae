"use client";

import React from "react";
import { ProjectRecord } from "@/lib/cv-schema";
import { isValidUrl, sanitizeUrl, formatUrlDisplay } from "@/lib/cv-utils";

interface ProjectsSectionProps {
  projects: ProjectRecord[];
  themeAccent: string;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  themeAccent,
}) => {
  if (!projects || projects.length === 0) {
    return (
      <section className="mb-5 cv-entry break-inside-avoid print:hidden">
        <div
          className="cv-section-heading border-b pb-1 mb-2.5 flex items-center justify-between"
          style={{ borderColor: "#e2e0d8" }}
        >
          <h2
            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-900"
            style={{ color: themeAccent }}
          >
            Academic & Software Projects
          </h2>
          <span className="text-[11px] text-stone-400 font-sans">
            Section Ready
          </span>
        </div>
        <div className="p-3 border border-dashed border-stone-200 rounded text-xs text-stone-500 bg-stone-50/40">
          <p className="font-medium text-stone-700">No projects added yet.</p>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Add coursework software, web applications, or algorithmic systems via the &ldquo;Projects&rdquo; tab in the sidebar. This section is automatically hidden in print until entries are added.
          </p>
        </div>
      </section>
    );
  }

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
          Academic & Software Projects
        </h2>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => (
          <div key={proj.id} className="cv-entry break-inside-avoid text-sm">
            <div className="flex justify-between items-baseline gap-4">
              <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                <span>{proj.title}</span>
                {proj.role && (
                  <span className="font-normal text-stone-600 text-xs sm:text-sm ml-1.5">
                    ({proj.role})
                  </span>
                )}
              </div>
              {proj.dates && (
                <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                  {proj.dates}
                </div>
              )}
            </div>

            {proj.subtitle && (
              <div className="text-xs text-stone-600 italic mt-0.5">
                {proj.subtitle}
              </div>
            )}

            {proj.description && (
              <p className="text-xs sm:text-sm text-stone-800 mt-1 leading-relaxed">
                {proj.description}
              </p>
            )}

            {proj.highlights && proj.highlights.length > 0 && (
              <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1 space-y-0.5">
                {proj.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}

            {/* Technologies as a simple readable text line */}
            {proj.technologies && proj.technologies.length > 0 && (
              <div className="mt-1.5 text-xs text-stone-600">
                <span className="font-medium text-stone-700">Technologies:</span>{" "}
                <span className="text-stone-800">{proj.technologies.join(", ")}</span>
              </div>
            )}

            {/* Project Links */}
            {(isValidUrl(proj.repositoryUrl) || isValidUrl(proj.liveUrl)) && (
              <div className="mt-1 flex items-center gap-4 text-xs">
                {isValidUrl(proj.repositoryUrl) && (
                  <a
                    href={sanitizeUrl(proj.repositoryUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-mono text-[11.5px] text-stone-700"
                  >
                    <span className="font-sans font-medium text-stone-500 mr-1">Code:</span>
                    {formatUrlDisplay(proj.repositoryUrl)}
                  </a>
                )}
                {isValidUrl(proj.liveUrl) && (
                  <a
                    href={sanitizeUrl(proj.liveUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-mono text-[11.5px] text-stone-700"
                  >
                    <span className="font-sans font-medium text-stone-500 mr-1">Demo:</span>
                    {formatUrlDisplay(proj.liveUrl)}
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
