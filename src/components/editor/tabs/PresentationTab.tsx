"use client";

import React from "react";
import { PresentationSettings, ModernDesignConfig, JakesDesignConfig } from "@/lib/cv-schema";
import {
  Layout,
  Palette,
  Camera,
  Type,
  Sliders,
  RotateCcw,
  Sparkles,
  Check,
  Upload,
  Trash2,
} from "lucide-react";

interface PresentationTabProps {
  presentation: PresentationSettings;
  onChange: (updated: PresentationSettings) => void;
}

export const PresentationTab: React.FC<PresentationTabProps> = ({
  presentation,
  onChange,
}) => {
  const currentTemplate = presentation.templateId || "modern";

  // Modern defaults
  const modernConfig: ModernDesignConfig = presentation.designConfig?.modern || {
    mainBg: "#ffffff",
    sidebarBg: "#c4b5a0",
    headerBg: "#e8e0d5",
    accentColor: "#141414",
    fontFamily: "sans",
    headingColor: "#141414",
    bodyTextColor: "#292524",
    secondaryTextColor: "#57534e",
    nameColor: "#141414",
    sidebarPosition: "left",
    sidebarWidth: 32,
    headerHeight: 8,
    showHeader: true,
    isInverted: false,
  };

  // Jake's defaults
  const jakesConfig: JakesDesignConfig = presentation.designConfig?.jakes || {
    fontFamily: "serif",
    headingColor: "#000000",
    bodyTextColor: "#111827",
    accentColor: "#000000",
    sectionDivider: true,
  };

  const updatePresentation = (patch: Partial<PresentationSettings>) => {
    onChange({
      ...presentation,
      ...patch,
    });
  };

  const updateModernConfig = (patch: Partial<ModernDesignConfig>) => {
    const updated = {
      ...presentation,
      designConfig: {
        ...presentation.designConfig,
        modern: {
          ...modernConfig,
          ...patch,
        },
        jakes: jakesConfig,
      },
    };
    onChange(updated);
  };

  const updateJakesConfig = (patch: Partial<JakesDesignConfig>) => {
    const updated = {
      ...presentation,
      designConfig: {
        ...presentation.designConfig,
        modern: modernConfig,
        jakes: {
          ...jakesConfig,
          ...patch,
        },
      },
    };
    onChange(updated);
  };

  const switchTemplate = (templateId: "jakes" | "modern") => {
    updatePresentation({
      templateId,
      layout: templateId === "jakes" ? "classic-single" : "editorial-two-col",
    });
  };

  // 1-Click Color Inversion for Modern Sidebar
  const handleInvertColors = () => {
    updateModernConfig({
      isInverted: !modernConfig.isInverted,
    });
  };

  // Reset modern template to defaults
  const handleResetModern = () => {
    updateModernConfig({
      mainBg: "#ffffff",
      sidebarBg: "#c4b5a0",
      headerBg: "#e8e0d5",
      accentColor: "#141414",
      fontFamily: "sans",
      headingColor: "#141414",
      bodyTextColor: "#292524",
      secondaryTextColor: "#57534e",
      nameColor: "#141414",
      sidebarPosition: "left",
      sidebarWidth: 32,
      headerHeight: 8,
      showHeader: true,
      isInverted: false,
    });
  };

  // Reset Jake's template to defaults
  const handleResetJakes = () => {
    updateJakesConfig({
      fontFamily: "serif",
      headingColor: "#000000",
      bodyTextColor: "#111827",
      accentColor: "#000000",
      sectionDivider: true,
    });
  };

  // Photo Upload Handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG, WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image is larger than 5MB. Please choose a smaller file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      updatePresentation({
        photoUrl: url,
        showPhotoPlaceholder: true,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4 text-xs">
      <div>
        <h4 className="font-semibold text-stone-900 text-sm">Resume Template & Design Styling</h4>
        <p className="text-[11px] text-stone-500 mt-0.5">
          Select your resume template and customize colors, typography, and layout proportions in real time.
        </p>
      </div>

      {/* ─── TEMPLATE SELECTOR ─── */}
      <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-2.5">
        <label className="block font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
          <Layout className="w-3.5 h-3.5 text-stone-600" />
          Choose Active Resume Template
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {/* Option A: Classic Jake's Resume */}
          <button
            type="button"
            onClick={() => switchTemplate("jakes")}
            className={`p-3 rounded-lg border text-left transition relative cursor-pointer ${
              currentTemplate === "jakes"
                ? "border-stone-900 bg-stone-50/80 ring-1 ring-stone-900"
                : "border-stone-200 hover:border-stone-400 bg-white"
            }`}
          >
            {currentTemplate === "jakes" && (
              <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-stone-900 text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </span>
            )}
            <div className="font-bold text-stone-900 text-xs">Classic Jake&apos;s Resume</div>
            <div className="text-[10.5px] text-stone-500 mt-1 leading-snug">
              Single-column, ATS-friendly LaTeX standard. Clean white background, zero sidebars or photos.
            </div>
          </button>

          {/* Option B: Modern Sidebar */}
          <button
            type="button"
            onClick={() => switchTemplate("modern")}
            className={`p-3 rounded-lg border text-left transition relative cursor-pointer ${
              currentTemplate === "modern"
                ? "border-stone-900 bg-stone-50/80 ring-1 ring-stone-900"
                : "border-stone-200 hover:border-stone-400 bg-white"
            }`}
          >
            {currentTemplate === "modern" && (
              <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-stone-900 text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </span>
            )}
            <div className="font-bold text-stone-900 text-xs">Modern Sidebar (Canva Style)</div>
            <div className="text-[10.5px] text-stone-500 mt-1 leading-snug">
              Two-region editorial layout with colored sidebar, header banner, and customizable palette.
            </div>
          </button>
        </div>
      </div>

      {/* ─── MODERN SIDEBAR CONTROLS ─── */}
      {currentTemplate === "modern" && (
        <div className="space-y-4">
          {/* A. Background Colors */}
          <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-stone-600" />
                Background & Accent Colors
              </label>

              {/* Invert Colors Button */}
              <button
                type="button"
                onClick={handleInvertColors}
                className="inline-flex items-center gap-1 px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded text-[10.5px] font-medium transition cursor-pointer"
                title="1-Click swap of main and sidebar background and text roles"
              >
                <Sparkles className="w-3 h-3 text-amber-600" />
                <span>Invert Colors</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Main Document Background</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.mainBg}
                    onChange={(e) => updateModernConfig({ mainBg: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.mainBg}
                    onChange={(e) => updateModernConfig({ mainBg: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Sidebar Background</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.sidebarBg}
                    onChange={(e) => updateModernConfig({ sidebarBg: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.sidebarBg}
                    onChange={(e) => updateModernConfig({ sidebarBg: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Top Header Background</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.headerBg}
                    onChange={(e) => updateModernConfig({ headerBg: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.headerBg}
                    onChange={(e) => updateModernConfig({ headerBg: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Accent / Separator Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.accentColor}
                    onChange={(e) => updateModernConfig({ accentColor: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.accentColor}
                    onChange={(e) => updateModernConfig({ accentColor: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* B. Typography & Text Colors */}
          <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-3">
            <label className="font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-stone-600" />
              Font Family & Text Colors
            </label>

            <div>
              <label className="block text-[10.5px] text-stone-600 mb-1">Font Family</label>
              <div className="grid grid-cols-3 gap-2">
                {(["sans", "serif", "mono"] as const).map((font) => (
                  <button
                    key={font}
                    type="button"
                    onClick={() => updateModernConfig({ fontFamily: font })}
                    className={`py-1.5 px-2 rounded border text-center font-medium capitalize cursor-pointer transition ${
                      modernConfig.fontFamily === font
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    {font === "sans" ? "Sans (Modern)" : font === "serif" ? "Serif (Classic)" : "Mono"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Heading Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.headingColor}
                    onChange={(e) => updateModernConfig({ headingColor: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.headingColor}
                    onChange={(e) => updateModernConfig({ headingColor: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Name / Title Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={modernConfig.nameColor}
                    onChange={(e) => updateModernConfig({ nameColor: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={modernConfig.nameColor}
                    onChange={(e) => updateModernConfig({ nameColor: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* C. Layout Proportions & Sidebar Placement */}
          <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-3">
            <label className="font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-stone-600" />
              Layout Proportions & Positioning
            </label>

            <div>
              <label className="block text-[10.5px] text-stone-600 mb-1">Sidebar Placement</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateModernConfig({ sidebarPosition: "left" })}
                  className={`py-1.5 px-3 rounded border text-center font-medium cursor-pointer transition ${
                    modernConfig.sidebarPosition === "left"
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  Left Sidebar
                </button>
                <button
                  type="button"
                  onClick={() => updateModernConfig({ sidebarPosition: "right" })}
                  className={`py-1.5 px-3 rounded border text-center font-medium cursor-pointer transition ${
                    modernConfig.sidebarPosition === "right"
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  Right Sidebar
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10.5px] text-stone-600 mb-1">
                <span>Sidebar Width</span>
                <span className="font-mono">{modernConfig.sidebarWidth}%</span>
              </div>
              <input
                type="range"
                min="22"
                max="38"
                step="1"
                value={modernConfig.sidebarWidth}
                onChange={(e) => updateModernConfig({ sidebarWidth: Number(e.target.value) })}
                className="w-full accent-stone-900 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-medium text-stone-800 text-xs block">Top Header Banner</span>
                <span className="text-[10.5px] text-stone-500">Enable or disable the colored name banner</span>
              </div>
              <input
                type="checkbox"
                checked={modernConfig.showHeader}
                onChange={(e) => updateModernConfig({ showHeader: e.target.checked })}
                className="rounded text-stone-900 focus:ring-stone-700 w-4 h-4 cursor-pointer"
              />
            </div>
          </div>

          {/* D. Profile Photograph (Disabled by default) */}
          <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-stone-600" />
                  Candidate Profile Photograph
                </label>
                <p className="text-[10.5px] text-stone-500 mt-0.5">
                  Disabled by default. Space is automatically reclaimed when disabled.
                </p>
              </div>
              <input
                type="checkbox"
                checked={presentation.showPhotoPlaceholder}
                onChange={(e) => updatePresentation({ showPhotoPlaceholder: e.target.checked })}
                className="rounded text-stone-900 focus:ring-stone-700 w-4 h-4 cursor-pointer"
              />
            </div>

            {presentation.showPhotoPlaceholder && (
              <div className="pt-2 border-t border-stone-100 flex items-center gap-3">
                {presentation.photoUrl ? (
                  <div className="relative w-12 h-14 rounded border border-stone-300 overflow-hidden shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={presentation.photoUrl}
                      alt="Uploaded candidate portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-14 rounded border border-dashed border-stone-300 bg-stone-50 flex items-center justify-center text-[10px] text-stone-400 shrink-0">
                    No image
                  </div>
                )}

                <div className="flex-1 space-y-1.5">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded text-xs font-medium cursor-pointer transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/webp"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {presentation.photoUrl && (
                    <button
                      type="button"
                      onClick={() => updatePresentation({ photoUrl: "" })}
                      className="inline-flex items-center gap-1 ml-2 px-2 py-1 text-red-600 hover:bg-red-50 rounded text-xs transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                  <div className="text-[10px] text-stone-400">PNG, JPG, WebP up to 5MB.</div>
                </div>
              </div>
            )}
          </div>

          {/* Reset Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleResetModern}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-stone-600 hover:text-stone-900 border border-stone-200 hover:bg-stone-50 rounded text-xs transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Modern Design to Defaults</span>
            </button>
          </div>
        </div>
      )}

      {/* ─── JAKES RESUME CONTROLS ─── */}
      {currentTemplate === "jakes" && (
        <div className="space-y-4">
          <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-3">
            <label className="font-semibold text-stone-800 text-[11px] flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-stone-600" />
              Typography & Divider Styling
            </label>

            <div>
              <label className="block text-[10.5px] text-stone-600 mb-1">Font Family</label>
              <div className="grid grid-cols-3 gap-2">
                {(["serif", "sans", "mono"] as const).map((font) => (
                  <button
                    key={font}
                    type="button"
                    onClick={() => updateJakesConfig({ fontFamily: font })}
                    className={`py-1.5 px-2 rounded border text-center font-medium capitalize cursor-pointer transition ${
                      jakesConfig.fontFamily === font
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    {font === "serif" ? "Serif (LaTeX)" : font === "sans" ? "Sans" : "Mono"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Heading & Name Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={jakesConfig.headingColor}
                    onChange={(e) => updateJakesConfig({ headingColor: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={jakesConfig.headingColor}
                    onChange={(e) => updateJakesConfig({ headingColor: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] text-stone-600 mb-1">Section Divider Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={jakesConfig.accentColor}
                    onChange={(e) => updateJakesConfig({ accentColor: e.target.value })}
                    className="w-7 h-7 rounded border border-stone-300 p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={jakesConfig.accentColor}
                    onChange={(e) => updateJakesConfig({ accentColor: e.target.value })}
                    className="w-20 px-1.5 py-0.5 border border-stone-200 rounded text-[11px] font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-medium text-stone-800 text-xs block">Section Dividers</span>
                <span className="text-[10.5px] text-stone-500">Show clean horizontal lines beneath section titles</span>
              </div>
              <input
                type="checkbox"
                checked={jakesConfig.sectionDivider !== false}
                onChange={(e) => updateJakesConfig({ sectionDivider: e.target.checked })}
                className="rounded text-stone-900 focus:ring-stone-700 w-4 h-4 cursor-pointer"
              />
            </div>
          </div>

          {/* Reset Button */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleResetJakes}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-stone-600 hover:text-stone-900 border border-stone-200 hover:bg-stone-50 rounded text-xs transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Jake&apos;s Design to Defaults</span>
            </button>
          </div>
        </div>
      )}

      {/* ─── SECTION VISIBILITY CONTROLS ─── */}
      <div className="p-3.5 bg-white rounded-lg border border-stone-200 shadow-2xs space-y-2.5">
        <label className="font-semibold text-stone-800 text-[11px] block">
          Section Visibility on CV
        </label>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { key: "summary", label: "Professional Summary" },
            { key: "education", label: "Education" },
            { key: "experience", label: "Work Experience" },
            { key: "projects", label: "Projects" },
            { key: "skills", label: "Technical Skills" },
            { key: "certifications", label: "Certifications" },
            { key: "achievements", label: "Achievements & Awards" },
            { key: "leadership", label: "Leadership & Activities" },
          ].map(({ key, label }) => {
            const isVisible = presentation.sectionVisibility?.[key] !== false;
            return (
              <label key={key} className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => {
                    const sectionVisibility = {
                      ...presentation.sectionVisibility,
                      [key]: e.target.checked,
                    };
                    updatePresentation({ sectionVisibility });
                  }}
                  className="rounded text-stone-900 focus:ring-stone-700"
                />
                <span className="text-stone-700 text-[11px]">{label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};
