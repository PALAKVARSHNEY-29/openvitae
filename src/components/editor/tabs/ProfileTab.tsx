"use client";

import React from "react";
import { Profile, PresentationSettings } from "@/lib/cv-schema";
import { Camera, Upload, Trash2, CheckCircle2 } from "lucide-react";

interface ProfileTabProps {
  profile: Profile;
  onChange: (updated: Profile) => void;
  presentation: PresentationSettings;
  onPresentationChange: (updated: PresentationSettings) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  profile,
  onChange,
  presentation,
  onPresentationChange,
}) => {
  const updateField = <K extends keyof Profile>(field: K, value: Profile[K]) => {
    onChange({ ...profile, [field]: value });
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onPresentationChange({
        ...presentation,
        photoUrl: result,
        showPhotoPlaceholder: true,
      });
    };
    reader.readAsDataURL(file);
  };

  const headline = profile.professionalHeadline || profile.headline || "";

  return (
    <div className="space-y-5 text-xs">
      <div>
        <h4 className="font-semibold text-stone-900 text-sm">Personal Identity & Contact</h4>
        <p className="text-[11px] text-stone-500 mt-0.5">
          Candidate name, professional interest descriptor, verified contact links, and photograph.
        </p>
      </div>

      {/* ─── CANDIDATE PHOTOGRAPH & HEADSHOT CONTROLS ─── */}
      <div className="p-3.5 bg-stone-50 border border-stone-200 rounded-lg space-y-3">
        <div className="flex items-center justify-between">
          <label className="font-semibold text-stone-900 text-xs flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-stone-700" />
            Candidate Photograph
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
            <input
              type="checkbox"
              checked={presentation.showPhotoPlaceholder}
              onChange={(e) =>
                onPresentationChange({
                  ...presentation,
                  showPhotoPlaceholder: e.target.checked,
                })
              }
              className="rounded text-stone-900"
            />
            <span
              className={
                presentation.showPhotoPlaceholder
                  ? "text-stone-900 font-semibold"
                  : "text-stone-400"
              }
            >
              {presentation.showPhotoPlaceholder ? "Visible on CV" : "Hidden"}
            </span>
          </label>
        </div>

        {presentation.showPhotoPlaceholder && (
          <div className="pt-2.5 border-t border-stone-200 flex flex-col sm:flex-row items-start gap-3.5">
            {/* Visual Thumbnail */}
            <div className="w-16 h-20 shrink-0 border-2 border-white rounded-xl shadow-xs overflow-hidden bg-stone-200 flex items-center justify-center">
              {presentation.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={presentation.photoUrl}
                  alt="Candidate preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-1 text-stone-400">
                  <Camera className="w-4 h-4 mx-auto mb-0.5 text-stone-400 stroke-1" />
                  <span className="text-[8px] font-semibold uppercase block leading-tight">
                    Paste Box
                  </span>
                  <span className="text-[7px] text-stone-400 block font-mono">
                    35×45mm
                  </span>
                </div>
              )}
            </div>

            {/* Upload & Toggle Options */}
            <div className="flex-1 space-y-2">
              <div className="text-[11px] text-stone-600 leading-snug">
                {presentation.photoUrl ? (
                  <span className="text-emerald-700 font-medium inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Digital photo attached. It will render in the white-bordered portrait frame.
                  </span>
                ) : (
                  <span>
                    Currently set to <strong>35 × 45 mm physical paste cutout</strong>. You can paste a physical photo on the printed document, or upload a digital file below.
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium cursor-pointer shadow-xs transition">
                  <Upload className="w-3.5 h-3.5" />
                  {presentation.photoUrl ? "Replace Photo" : "Upload Digital Photo"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoFileUpload}
                    className="hidden"
                  />
                </label>

                {presentation.photoUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      onPresentationChange({
                        ...presentation,
                        photoUrl: "",
                      })
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-300 hover:bg-stone-100 hover:text-red-700 rounded text-xs text-stone-700 transition cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3 text-stone-500" />
                    Use Physical Paste Box
                  </button>
                )}
              </div>

              {/* Optional direct URL input */}
              <div className="pt-1">
                <input
                  type="text"
                  value={presentation.photoUrl || ""}
                  onChange={(e) =>
                    onPresentationChange({
                      ...presentation,
                      photoUrl: e.target.value,
                    })
                  }
                  placeholder="Or paste online image URL (https://...)"
                  className="w-full px-2 py-1 text-[11px] border border-stone-300 rounded focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3.5">
        {/* Full Name */}
        <div>
          <label className="block font-medium text-stone-800 mb-1">
            Candidate Full Name <span className="text-stone-400 font-normal">(Placeholder)</span>
          </label>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g. Jane Doe / Candidate Name"
            className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>

        {/* Professional Headline */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="font-medium text-stone-800">
              Professional headline (optional)
            </label>
            <span className="text-[10px] text-stone-400">Short role/interest descriptor</span>
          </div>
          <input
            type="text"
            value={headline}
            onChange={(e) => {
              updateField("professionalHeadline", e.target.value);
              updateField("headline", e.target.value);
            }}
            placeholder="e.g. Computer Application Student | Software & Systems Foundations"
            className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
          <p className="text-[10.5px] text-stone-500 mt-1 leading-normal">
            A concise role or technical focus descriptor. Do not repeat your full degree title or university here (those belong under Education).
          </p>
        </div>

        {/* Contact Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-200">
          <div>
            <label className="block font-medium text-stone-800 mb-1">Email Address</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="e.g. student@amu.ac.in"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-stone-800 mb-1">Phone Number</label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-medium text-stone-800 mb-1">Location / City</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="e.g. Seattle, WA, United States"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Web Links */}
        <div className="space-y-2.5 pt-2 border-t border-stone-200">
          <div className="font-medium text-stone-800 text-[11px]">
            Profiles & External Links (Clean in Print)
          </div>

          <div>
            <label className="block text-stone-600 mb-0.5">LinkedIn Profile URL</label>
            <input
              type="text"
              value={profile.linkedinUrl}
              onChange={(e) => updateField("linkedinUrl", e.target.value)}
              placeholder="e.g. linkedin.com/in/username"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-stone-600 mb-0.5">GitHub Profile URL</label>
            <input
              type="text"
              value={profile.githubUrl}
              onChange={(e) => updateField("githubUrl", e.target.value)}
              placeholder="e.g. github.com/username"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-stone-600 mb-0.5">Personal Portfolio / Website</label>
            <input
              type="text"
              value={profile.portfolioUrl}
              onChange={(e) => updateField("portfolioUrl", e.target.value)}
              placeholder="e.g. portfolio.domain.com"
              className="w-full px-2.5 py-1.5 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Summary Narrative */}
        <div className="pt-2 border-t border-stone-200 space-y-2">
          <div className="flex items-center justify-between">
            <label className="font-medium text-stone-800">
              Professional Summary / Academic Profile
            </label>
            <label className="flex items-center gap-1.5 text-[11px] text-stone-600 cursor-pointer">
              <input
                type="checkbox"
                checked={profile.showSummary !== false}
                onChange={(e) => updateField("showSummary", e.target.checked)}
                className="rounded text-stone-900"
              />
              <span>Show in CV</span>
            </label>
          </div>

          <textarea
            rows={4}
            value={profile.summary}
            onChange={(e) => updateField("summary", e.target.value)}
            placeholder="Write a disciplined academic summary describing your curriculum focus, systems interests, and approach to computing..."
            className="w-full p-2.5 border border-stone-300 rounded text-xs leading-relaxed focus:ring-1 focus:ring-stone-700 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
