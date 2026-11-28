"use client";

import React from "react";
import { PrivacySettings } from "@/lib/cv-schema";
import { ShieldCheck, Info } from "lucide-react";

interface PrivacyTabProps {
  privacy: PrivacySettings;
  onChange: (updated: PrivacySettings) => void;
}

export const PrivacyTab: React.FC<PrivacyTabProps> = ({ privacy, onChange }) => {
  const updateField = <K extends keyof PrivacySettings>(field: K, value: PrivacySettings[K]) => {
    onChange({ ...privacy, [field]: value });
  };

  return (
    <div className="space-y-4 text-xs">
      <div>
        <h4 className="font-semibold text-stone-900 text-sm flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-stone-700" />
          Demographic & Privacy Controls
        </h4>
        <p className="text-[11px] text-stone-500 mt-0.5">
          Configure optional personal demographic details and individual print visibility flags.
        </p>
      </div>

      {/* Advisory Note */}
      <div className="p-3 bg-stone-100/80 border border-stone-200 rounded-md text-stone-700 space-y-1.5">
        <div className="flex items-start gap-1.5 font-medium text-stone-900 text-[11px]">
          <Info className="w-3.5 h-3.5 text-stone-600 shrink-0 mt-0.5" />
          <span>Industry Privacy Advisory:</span>
        </div>
        <p className="text-[11px] leading-relaxed text-stone-600">
          Demographic attributes (Age, Gender, Religion, Date of Birth) are generally unnecessary on software engineering and technical CVs, where merit and portfolio proof are paramount. They remain <strong>hidden by default</strong> and should only be toggled visible when explicitly requested by a formal institutional or government application protocol.
        </p>
      </div>

      {/* Field Toggles */}
      <div className="space-y-3 pt-1">
        {/* Date of Birth */}
        <div className="p-3 bg-white rounded border border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-stone-800">Date of Birth (DOB)</span>
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={privacy.showDateOfBirth}
                onChange={(e) => updateField("showDateOfBirth", e.target.checked)}
                className="rounded text-stone-800"
              />
              <span className={privacy.showDateOfBirth ? "text-stone-900 font-medium" : "text-stone-400"}>
                {privacy.showDateOfBirth ? "Visible on CV" : "Hidden (Default)"}
              </span>
            </label>
          </div>
          <input
            type="text"
            value={privacy.dateOfBirth}
            onChange={(e) => updateField("dateOfBirth", e.target.value)}
            placeholder="e.g. DD / MM / YYYY"
            className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>

        {/* Age */}
        <div className="p-3 bg-white rounded border border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-stone-800">Age</span>
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={privacy.showAge}
                onChange={(e) => updateField("showAge", e.target.checked)}
                className="rounded text-stone-800"
              />
              <span className={privacy.showAge ? "text-stone-900 font-medium" : "text-stone-400"}>
                {privacy.showAge ? "Visible on CV" : "Hidden (Default)"}
              </span>
            </label>
          </div>
          <input
            type="text"
            value={privacy.age}
            onChange={(e) => updateField("age", e.target.value)}
            placeholder="e.g. 21"
            className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>

        {/* Gender */}
        <div className="p-3 bg-white rounded border border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-stone-800">Gender</span>
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={privacy.showGender}
                onChange={(e) => updateField("showGender", e.target.checked)}
                className="rounded text-stone-800"
              />
              <span className={privacy.showGender ? "text-stone-900 font-medium" : "text-stone-400"}>
                {privacy.showGender ? "Visible on CV" : "Hidden (Default)"}
              </span>
            </label>
          </div>
          <input
            type="text"
            value={privacy.gender}
            onChange={(e) => updateField("gender", e.target.value)}
            placeholder="e.g. Male / Female / Prefer not to say"
            className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>

        {/* Religion */}
        <div className="p-3 bg-white rounded border border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-stone-800">Religion</span>
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
              <input
                type="checkbox"
                checked={privacy.showReligion}
                onChange={(e) => updateField("showReligion", e.target.checked)}
                className="rounded text-stone-800"
              />
              <span className={privacy.showReligion ? "text-stone-900 font-medium" : "text-stone-400"}>
                {privacy.showReligion ? "Visible on CV" : "Hidden (Default)"}
              </span>
            </label>
          </div>
          <input
            type="text"
            value={privacy.religion}
            onChange={(e) => updateField("religion", e.target.value)}
            placeholder="e.g. Islam / Optional"
            className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

