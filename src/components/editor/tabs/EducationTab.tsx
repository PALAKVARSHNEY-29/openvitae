"use client";

import React from "react";
import {
  EducationItem,
  UndergraduateEducation,
  SeniorSecondaryEducation,
  SecondaryEducation,
  GeneralEducation,
  CurriculumPeriod,
} from "@/lib/cv-schema";
import { Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface EducationTabProps {
  education: EducationItem[];
  onChange: (updated: EducationItem[]) => void;
}

export const EducationTab: React.FC<EducationTabProps> = ({ education, onChange }) => {
  const updateRecord = (index: number, updated: Partial<EducationItem>) => {
    const list = [...education];
    list[index] = { ...list[index], ...updated } as EducationItem;
    onChange(list);
  };

  const addUndergraduate = () => {
    const newUg: UndergraduateEducation = {
      id: generateId("edu-ug"),
      type: "undergraduate",
      institution: "",
      qualification: "B.Sc. (Hons.)",
      major: "Computer Application",
      currentStudyStage: "",
      startYear: "",
      expectedCompletionYear: "",
      cgpaOrResult: "",
      location: "",
      includeInCv: true,
      showCurriculumProgression: true,
      curriculumProgression: [],
      relevantCoursework: [],
      notes: "",
    };
    onChange([...education, newUg]);
  };

  const addSeniorSecondary = () => {
    const newSs: SeniorSecondaryEducation = {
      id: generateId("edu-xii"),
      type: "senior_secondary",
      qualificationTitle: "Senior Secondary (Class XII)",
      schoolName: "",
      board: "",
      stream: "",
      passingYear: "",
      result: "",
      location: "",
      includeInCv: true,
    };
    onChange([...education, newSs]);
  };

  const addSecondary = () => {
    const newSec: SecondaryEducation = {
      id: generateId("edu-x"),
      type: "secondary",
      qualificationTitle: "Secondary School Certificate (Class X)",
      schoolName: "",
      board: "",
      passingYear: "",
      result: "",
      location: "",
      includeInCv: true,
    };
    onChange([...education, newSec]);
  };

  const removeRecord = (index: number) => {
    onChange(education.filter((_, i) => i !== index));
  };

  const updateCurriculumPeriod = (
    eduIndex: number,
    periodIndex: number,
    field: keyof CurriculumPeriod,
    value: string
  ) => {
    const list = [...education];
    const edu = list[eduIndex];
    if (edu.type !== "undergraduate") return;
    const ug = { ...edu } as UndergraduateEducation;
    const periods = [...(ug.curriculumProgression || [])];
    periods[periodIndex] = { ...periods[periodIndex], [field]: value };
    ug.curriculumProgression = periods;
    list[eduIndex] = ug;
    onChange(list);
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Education Records</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Distinct semantic forms for University, Senior Secondary (Class XII), and Secondary (Class X).
          </p>
        </div>
      </div>

      {/* Add New Record Buttons */}
      <div className="flex flex-wrap gap-2 pt-1 pb-2 border-b border-stone-200">
        <button
          type="button"
          onClick={addUndergraduate}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Degree / University
        </button>
        <button
          type="button"
          onClick={addSeniorSecondary}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Class XII
        </button>
        <button
          type="button"
          onClick={addSecondary}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Class X
        </button>
      </div>

      <div className="space-y-4">
        {education.map((item, index) => {
          // 1. UNDERGRADUATE / UNIVERSITY FORM
          if (item.type === "undergraduate") {
            const ug = item as UndergraduateEducation;

            return (
              <div
                key={ug.id}
                className="p-3.5 rounded-lg border border-stone-300 bg-white text-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-stone-100 pb-2">
                  <div>
                    <div className="font-bold text-stone-900 text-sm flex items-center gap-2">
                      <span>{ug.qualification || "Undergraduate Degree"} in {ug.major || "Major"}</span>
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5">
                      {ug.institution}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateRecord(index, { includeInCv: !ug.includeInCv })}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-600 hover:text-stone-900 px-2 py-0.5 rounded border border-stone-200"
                      title="Toggle inclusion in CV"
                    >
                      {ug.includeInCv ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-stone-400" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                    {education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRecord(index)}
                        className="text-stone-400 hover:text-red-600 p-1 rounded"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Institution Name
                    </label>
                    <input
                      type="text"
                      value={ug.institution}
                      onChange={(e) => updateRecord(index, { institution: e.target.value })}
                      placeholder="e.g. Pacific Coast University"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Qualification / Programme
                    </label>
                    <input
                      type="text"
                      value={ug.qualification}
                      onChange={(e) => updateRecord(index, { qualification: e.target.value })}
                      placeholder="e.g. B.Sc. (Hons.)"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Major / Specialisation
                    </label>
                    <input
                      type="text"
                      value={ug.major}
                      onChange={(e) => updateRecord(index, { major: e.target.value })}
                      placeholder="e.g. Computer Application"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Current Study Stage
                    </label>
                    <input
                      type="text"
                      value={ug.currentStudyStage}
                      onChange={(e) => updateRecord(index, { currentStudyStage: e.target.value })}
                      placeholder="e.g. Third Year, Semester 5"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      CGPA / Marks / Result
                    </label>
                    <input
                      type="text"
                      value={ug.cgpaOrResult || ""}
                      onChange={(e) => updateRecord(index, { cgpaOrResult: e.target.value })}
                      placeholder="e.g. 8.6 CGPA"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Start Year (Optional)
                    </label>
                    <input
                      type="text"
                      value={ug.startYear || ""}
                      onChange={(e) => updateRecord(index, { startYear: e.target.value })}
                      placeholder="e.g. 2022"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Expected Completion Year (Optional)
                    </label>
                    <input
                      type="text"
                      value={ug.expectedCompletionYear || ""}
                      onChange={(e) => updateRecord(index, { expectedCompletionYear: e.target.value })}
                      placeholder="e.g. 2025"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Location (Optional)
                    </label>
                    <input
                      type="text"
                      value={ug.location || ""}
                      onChange={(e) => updateRecord(index, { location: e.target.value })}
                      placeholder="e.g. Seattle, WA, United States"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Curriculum Progression Editor */}
                {ug.curriculumProgression && ug.curriculumProgression.length > 0 && (
                  <div className="pt-2.5 border-t border-stone-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-stone-800 text-[11px]">
                        Curriculum / Subject Progression Subsection
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-[10.5px] text-stone-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ug.showCurriculumProgression !== false}
                          onChange={(e) => updateRecord(index, { showCurriculumProgression: e.target.checked })}
                          className="rounded text-stone-800"
                        />
                        Display on CV
                      </label>
                    </div>

                    {ug.curriculumProgression.map((period, pIdx) => (
                      <div key={pIdx} className="p-2 bg-stone-50 rounded border border-stone-200 space-y-1.5">
                        <div className="font-medium text-stone-900 text-[11px]">
                          {period.period}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-stone-500">Minor Subject</label>
                            <input
                              type="text"
                              value={period.minor || ""}
                              onChange={(e) => updateCurriculumPeriod(index, pIdx, "minor", e.target.value)}
                              className="w-full px-2 py-1 border border-stone-300 rounded text-xs bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-stone-500">Generic Elective Subject</label>
                            <input
                              type="text"
                              value={period.genericCourse || ""}
                              onChange={(e) => updateCurriculumPeriod(index, pIdx, "genericCourse", e.target.value)}
                              className="w-full px-2 py-1 border border-stone-300 rounded text-xs bg-white"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] text-stone-500">Curriculum Note</label>
                          <input
                            type="text"
                            value={period.notes || ""}
                            onChange={(e) => updateCurriculumPeriod(index, pIdx, "notes", e.target.value)}
                            className="w-full px-2 py-1 border border-stone-300 rounded text-xs bg-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          // 2. SENIOR SECONDARY (CLASS XII) FORM
          if (item.type === "senior_secondary") {
            const ss = item as SeniorSecondaryEducation;
            return (
              <div
                key={ss.id}
                className="p-3.5 rounded-lg border border-stone-200 bg-white text-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-stone-100 pb-2">
                  <div>
                    <div className="font-bold text-stone-900 text-sm">
                      {ss.qualificationTitle}
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5">
                      School-level record (Class 12)
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateRecord(index, { includeInCv: !ss.includeInCv })}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-600 hover:text-stone-900 px-2 py-0.5 rounded border border-stone-200"
                    >
                      {ss.includeInCv ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-stone-400" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRecord(index)}
                      className="text-stone-400 hover:text-red-600 p-1 rounded"
                      title="Delete record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      School / College Name
                    </label>
                    <input
                      type="text"
                      value={ss.schoolName}
                      onChange={(e) => updateRecord(index, { schoolName: e.target.value })}
                      placeholder="e.g. Senior Secondary School (Boys / Girls)"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Board / Affiliation
                    </label>
                    <input
                      type="text"
                      value={ss.board}
                      onChange={(e) => updateRecord(index, { board: e.target.value })}
                      placeholder="e.g. CBSE / AMU Board / State Board"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Stream (Class XII)
                    </label>
                    <input
                      type="text"
                      value={ss.stream}
                      onChange={(e) => updateRecord(index, { stream: e.target.value })}
                      placeholder="e.g. Science (PCM / PCMB)"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Passing Year
                    </label>
                    <input
                      type="text"
                      value={ss.passingYear}
                      onChange={(e) => updateRecord(index, { passingYear: e.target.value })}
                      placeholder="e.g. 2022"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Result (Percentage / Marks / CGPA)
                    </label>
                    <input
                      type="text"
                      value={ss.result}
                      onChange={(e) => updateRecord(index, { result: e.target.value })}
                      placeholder="e.g. 91% or 9.2 CGPA"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Location (Optional)
                    </label>
                    <input
                      type="text"
                      value={ss.location || ""}
                      onChange={(e) => updateRecord(index, { location: e.target.value })}
                      placeholder="e.g. Seattle, WA"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            );
          }

          // 3. SECONDARY (CLASS X) FORM
          if (item.type === "secondary") {
            const sec = item as SecondaryEducation;
            return (
              <div
                key={sec.id}
                className="p-3.5 rounded-lg border border-stone-200 bg-white text-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-stone-100 pb-2">
                  <div>
                    <div className="font-bold text-stone-900 text-sm">
                      {sec.qualificationTitle}
                    </div>
                    <div className="text-[11px] text-stone-500 mt-0.5">
                      School-level record (Class 10)
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateRecord(index, { includeInCv: !sec.includeInCv })}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-600 hover:text-stone-900 px-2 py-0.5 rounded border border-stone-200"
                    >
                      {sec.includeInCv ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-stone-400" />
                          <span>Hidden</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRecord(index)}
                      className="text-stone-400 hover:text-red-600 p-1 rounded"
                      title="Delete record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      School Name
                    </label>
                    <input
                      type="text"
                      value={sec.schoolName}
                      onChange={(e) => updateRecord(index, { schoolName: e.target.value })}
                      placeholder="e.g. City High School"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Board / Affiliation
                    </label>
                    <input
                      type="text"
                      value={sec.board}
                      onChange={(e) => updateRecord(index, { board: e.target.value })}
                      placeholder="e.g. CBSE / ICSE / State Board"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Passing Year
                    </label>
                    <input
                      type="text"
                      value={sec.passingYear}
                      onChange={(e) => updateRecord(index, { passingYear: e.target.value })}
                      placeholder="e.g. 2020"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Result (Percentage / Marks / CGPA)
                    </label>
                    <input
                      type="text"
                      value={sec.result}
                      onChange={(e) => updateRecord(index, { result: e.target.value })}
                      placeholder="e.g. 89% or 9.0 CGPA"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                      Location (Optional)
                    </label>
                    <input
                      type="text"
                      value={sec.location || ""}
                      onChange={(e) => updateRecord(index, { location: e.target.value })}
                      placeholder="e.g. Seattle, WA"
                      className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            );
          }

          // 4. GENERAL / OTHER RECORD
          const gen = item as GeneralEducation;
          return (
            <div
              key={gen.id}
              className="p-3.5 rounded-lg border border-stone-200 bg-white text-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-stone-100 pb-2">
                <div className="font-bold text-stone-900 text-sm">
                  {gen.qualification || "Additional Record"}
                </div>
                <button
                  type="button"
                  onClick={() => removeRecord(index)}
                  className="text-stone-400 hover:text-red-600 p-1 rounded"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">Institution</label>
                  <input
                    type="text"
                    value={gen.institution}
                    onChange={(e) => updateRecord(index, { institution: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-0.5">Qualification</label>
                  <input
                    type="text"
                    value={gen.qualification}
                    onChange={(e) => updateRecord(index, { qualification: e.target.value })}
                    className="w-full px-2 py-1 border border-stone-300 rounded text-xs"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
