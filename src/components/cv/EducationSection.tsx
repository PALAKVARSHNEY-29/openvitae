"use client";

import React from "react";
import {
  EducationItem,
  UndergraduateEducation,
  SeniorSecondaryEducation,
  SecondaryEducation,
  GeneralEducation,
} from "@/lib/cv-schema";
import { isEducationItemPopulated } from "@/lib/cv-utils";

interface EducationSectionProps {
  education: EducationItem[];
  themeAccent: string;
  printEmptyLines?: boolean;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  education,
  themeAccent,
  printEmptyLines = false,
}) => {
  if (!education || education.length === 0) return null;

  // Filter visible records
  const visibleItems = education.filter((item) => item.includeInCv !== false);
  if (visibleItems.length === 0) return null;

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
          Education
        </h2>
      </div>

      <div className="space-y-4">
        {visibleItems.map((item) => {
          const isPopulated = isEducationItemPopulated(item);

          // If incomplete and printEmptyLines is false, hide from print
          if (!isPopulated && !printEmptyLines) {
            return (
              <div
                key={item.id}
                className="p-2.5 border border-dashed border-stone-200 rounded text-xs text-stone-500 bg-stone-50/40 print:hidden"
              >
                <div className="flex items-center justify-between font-medium text-stone-700">
                  <span>
                    {item.type === "senior_secondary"
                      ? item.qualificationTitle
                      : item.type === "secondary"
                      ? item.qualificationTitle
                      : item.type === "undergraduate"
                      ? `${item.qualification} in ${item.major}`
                      : "Education Record"}
                  </span>
                  <span className="text-[11px] text-amber-700 font-sans">
                    Slot Ready — Edit in Sidebar
                  </span>
                </div>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  Hidden from printed document until school name, board, or marks are entered.
                </p>
              </div>
            );
          }

          // If incomplete and printEmptyLines is true, render a clean blank fill-in line
          if (!isPopulated && printEmptyLines) {
            const title =
              item.type === "senior_secondary"
                ? item.qualificationTitle
                : item.type === "secondary"
                ? item.qualificationTitle
                : "Secondary / Higher Secondary Record";

            return (
              <div key={item.id} className="cv-entry border-b border-stone-200 pb-2 text-sm text-stone-800">
                <div className="flex justify-between items-baseline font-semibold">
                  <span>{title}</span>
                  <span className="font-mono text-xs text-stone-400">
                    Year: _________ | Result: _________
                  </span>
                </div>
                <div className="text-xs text-stone-500 mt-1">
                  School / Board: __________________________________________________
                </div>
              </div>
            );
          }

          // 1. Undergraduate Record (AMU)
          if (item.type === "undergraduate") {
            const ug = item as UndergraduateEducation;
            const hasDates = Boolean(ug.startYear || ug.expectedCompletionYear);
            const dateStr = hasDates
              ? `${ug.startYear ? ug.startYear : ""} – ${ug.expectedCompletionYear ? ug.expectedCompletionYear : "Present"}`
              : ug.currentStudyStage || "";

            return (
              <div key={ug.id} className="cv-entry break-inside-avoid">
                {/* Degree & Dates */}
                <div className="flex justify-between items-baseline gap-4">
                  <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                    {ug.qualification}
                    {ug.major ? ` in ${ug.major}` : ""}
                  </div>
                  {dateStr && (
                    <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                      {dateStr}
                    </div>
                  )}
                </div>

                {/* Institution & Location */}
                <div className="flex justify-between items-baseline text-xs sm:text-sm text-stone-700 mt-0.5">
                  <div className="font-medium text-stone-800">
                    {ug.institution}
                    {ug.location && <span className="font-normal text-stone-500 ml-1.5">• {ug.location}</span>}
                  </div>
                  {ug.cgpaOrResult && (
                    <div className="font-medium text-stone-800 shrink-0 text-xs">
                      Result: {ug.cgpaOrResult}
                    </div>
                  )}
                </div>

                {/* Current Stage Indicator */}
                {hasDates && ug.currentStudyStage && (
                  <div className="text-xs text-stone-600 mt-0.5">
                    Current Stage: <span className="text-stone-800 font-medium">{ug.currentStudyStage}</span>
                  </div>
                )}

                {/* Curriculum Progression Subsection */}
                {ug.showCurriculumProgression && ug.curriculumProgression && ug.curriculumProgression.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-stone-100 text-xs text-stone-700 space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-stone-600">
                      Curriculum & Subject Progression:
                    </div>
                    {ug.curriculumProgression.map((curr, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 text-stone-700">
                        <span className="font-medium text-stone-900 min-w-[180px] shrink-0">
                          {curr.period}:
                        </span>
                        <span className="text-stone-700">
                          {curr.minor && (
                            <span>
                              <strong>Minor:</strong> {curr.minor}
                            </span>
                          )}
                          {curr.genericCourse && curr.genericCourse.toLowerCase() !== "none" && (
                            <span>
                              {" "}• <strong>Generic Elective:</strong> {curr.genericCourse}
                            </span>
                          )}
                          {curr.notes && (
                            <span className="text-stone-500 ml-1.5 italic">
                              ({curr.notes})
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          // 2. Senior Secondary (Class XII) Record
          if (item.type === "senior_secondary") {
            const ss = item as SeniorSecondaryEducation;
            return (
              <div key={ss.id} className="cv-entry break-inside-avoid">
                <div className="flex justify-between items-baseline gap-4">
                  <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                    {ss.qualificationTitle}
                    {ss.stream ? ` (${ss.stream})` : ""}
                  </div>
                  {ss.passingYear && (
                    <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                      {ss.passingYear}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-baseline text-xs sm:text-sm text-stone-700 mt-0.5">
                  <div>
                    {ss.schoolName && <span className="font-medium text-stone-800">{ss.schoolName}</span>}
                    {ss.board && (
                      <span className="text-stone-600">
                        {ss.schoolName ? " • " : ""}
                        Board: {ss.board}
                      </span>
                    )}
                    {ss.location && <span className="text-stone-500 ml-1.5">• {ss.location}</span>}
                  </div>
                  {ss.result && (
                    <div className="font-medium text-stone-800 shrink-0 text-xs">
                      Result: {ss.result}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // 3. Secondary (Class X) Record
          if (item.type === "secondary") {
            const sec = item as SecondaryEducation;
            return (
              <div key={sec.id} className="cv-entry break-inside-avoid">
                <div className="flex justify-between items-baseline gap-4">
                  <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                    {sec.qualificationTitle}
                  </div>
                  {sec.passingYear && (
                    <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                      {sec.passingYear}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-baseline text-xs sm:text-sm text-stone-700 mt-0.5">
                  <div>
                    {sec.schoolName && <span className="font-medium text-stone-800">{sec.schoolName}</span>}
                    {sec.board && (
                      <span className="text-stone-600">
                        {sec.schoolName ? " • " : ""}
                        Board: {sec.board}
                      </span>
                    )}
                    {sec.location && <span className="text-stone-500 ml-1.5">• {sec.location}</span>}
                  </div>
                  {sec.result && (
                    <div className="font-medium text-stone-800 shrink-0 text-xs">
                      Result: {sec.result}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // 4. General / Other Record
          const gen = item as GeneralEducation;
          return (
            <div key={gen.id} className="cv-entry break-inside-avoid">
              <div className="flex justify-between items-baseline gap-4">
                <div className="font-bold text-stone-900 text-sm sm:text-[15px]">
                  {gen.qualification}
                  {gen.major ? ` in ${gen.major}` : ""}
                </div>
                {gen.yearOrPeriod && (
                  <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                    {gen.yearOrPeriod}
                  </div>
                )}
              </div>
              <div className="flex justify-between items-baseline text-xs sm:text-sm text-stone-700 mt-0.5">
                <div>
                  <span className="font-medium text-stone-800">{gen.institution}</span>
                  {gen.location && <span className="text-stone-500 ml-1.5">• {gen.location}</span>}
                </div>
                {gen.result && (
                  <div className="font-medium text-stone-800 shrink-0 text-xs">
                    Result: {gen.result}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
