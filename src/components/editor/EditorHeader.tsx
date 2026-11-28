"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CVData } from "@/lib/cv-schema";
import {
  Printer,
  Download,
  Upload,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Database,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Edit2,
  Check,
} from "lucide-react";

interface EditorHeaderProps {
  currentData: CVData;
  cvId?: string;
  docTitle: string;
  onTitleChange: (newTitle: string) => void;
  isDraft: boolean;
  zoom: number;
  setZoom: (z: number | ((prev: number) => number)) => void;
  onOpenImportModal: () => void;
  onReset: () => void;
  onPrint: () => void;
  onQuickDownload: () => void;
  onSaveToDb: () => void;
  onSwitchTemplate: (templateId: "jakes" | "modern") => void;
  dbSaveStatus: "idle" | "saving" | "saved" | "error";
  lastSavedAt: string | null;
}

export const EditorHeader: React.FC<EditorHeaderProps> = ({
  currentData,
  docTitle,
  onTitleChange,
  isDraft,
  zoom,
  setZoom,
  onOpenImportModal,
  onReset,
  onPrint,
  onQuickDownload,
  onSaveToDb,
  onSwitchTemplate,
  dbSaveStatus,
  lastSavedAt,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(docTitle);

  const currentTemplate = currentData.presentation.templateId || "modern";

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (tempTitle.trim() && tempTitle !== docTitle) {
      onTitleChange(tempTitle.trim());
    }
  };

  return (
    <header className="editor-topbar bg-white border-b border-stone-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-40 no-print">
      {/* Left: Navigation back to Dashboard + Document Title & Candidate */}
      <div className="flex items-center gap-3">
        {/* Back to Dashboard */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-100 border border-stone-200 transition"
          title="Return to Resume Dashboard"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <div className="h-5 w-px bg-stone-200" />

        {/* Title & Status */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            {isEditingTitle ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTitleSubmit()}
                  autoFocus
                  className="px-1.5 py-0.5 border border-stone-400 rounded text-xs font-bold text-stone-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleTitleSubmit}
                  className="p-1 text-emerald-700 hover:bg-emerald-50 rounded"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => {
                  setTempTitle(docTitle);
                  setIsEditingTitle(true);
                }}
                className="group flex items-center gap-1.5 cursor-pointer"
                title="Click to rename document"
              >
                <span className="font-bold text-stone-900 text-sm tracking-tight hover:underline">
                  {docTitle || "Untitled Resume"}
                </span>
                <Edit2 className="w-3 h-3 text-stone-400 group-hover:text-stone-700 opacity-60 group-hover:opacity-100" />
              </div>
            )}

            <span className="text-xs text-stone-400 font-sans">•</span>
            <span className="text-xs font-medium text-stone-500 truncate max-w-[160px]">
              {currentData.profile.fullName.trim() || "Candidate Profile"}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {/* Template Badge with Quick Switch */}
            <div className="inline-flex items-center rounded border border-stone-200 bg-stone-50 p-0.5 text-[10px]">
              <button
                type="button"
                onClick={() => onSwitchTemplate("jakes")}
                className={`px-1.5 py-0.5 rounded transition ${
                  currentTemplate === "jakes"
                    ? "bg-stone-900 text-white font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Jake&apos;s ATS
              </button>
              <button
                type="button"
                onClick={() => onSwitchTemplate("modern")}
                className={`px-1.5 py-0.5 rounded transition ${
                  currentTemplate === "modern"
                    ? "bg-stone-900 text-white font-semibold"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Modern Sidebar
              </button>
            </div>

            {isDraft && (
              <span className="inline-flex items-center gap-1 text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Unsaved edits
              </span>
            )}

            {/* SQLite Sync Status */}
            {dbSaveStatus === "saved" && (
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50/80 px-1.5 py-0.2 rounded border border-emerald-200 font-medium">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                Saved to SQLite {lastSavedAt ? `(${lastSavedAt})` : ""}
              </span>
            )}
            {dbSaveStatus === "saving" && (
              <span className="inline-flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200 font-medium">
                <Loader2 className="w-3 h-3 text-blue-600 animate-spin" />
                Saving to SQLite...
              </span>
            )}
            {dbSaveStatus === "error" && (
              <span className="inline-flex items-center gap-1 text-[10px] text-red-700 bg-red-50 px-1.5 py-0.2 rounded border border-red-200 font-medium">
                <AlertCircle className="w-3 h-3 text-red-600" />
                Database Save Failed
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
        {/* Zoom Controls */}
        <div className="hidden lg:flex items-center bg-stone-100 rounded border border-stone-200 px-1 py-0.5 text-xs text-stone-700">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, Math.round((z - 0.1) * 10) / 10))}
            className="p-1 hover:text-stone-900 rounded cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] px-1.5 min-w-[42px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.4, Math.round((z + 0.1) * 10) / 10))}
            className="p-1 hover:text-stone-900 rounded cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1.0)}
            className="p-1 hover:text-stone-900 rounded border-l border-stone-200 ml-0.5 cursor-pointer"
            title="Reset zoom to 100%"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>

        {/* Save to SQLite Database */}
        <button
          type="button"
          onClick={onSaveToDb}
          disabled={dbSaveStatus === "saving"}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white rounded text-xs font-semibold shadow-2xs transition cursor-pointer"
          title="Persist current CV changes to local SQLite database (data/cv.db)"
        >
          {dbSaveStatus === "saving" ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Database className="w-3.5 h-3.5" />
          )}
          <span>{dbSaveStatus === "saving" ? "Saving..." : "Save to DB"}</span>
        </button>

        {/* Reset to Defaults */}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-600 rounded text-xs font-medium transition cursor-pointer"
          title="Reset your working changes back to default template seed"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        {/* Import / JSON */}
        <button
          type="button"
          onClick={onOpenImportModal}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded text-xs font-medium transition cursor-pointer"
          title="Import or Export CV JSON file"
        >
          <Upload className="w-3.5 h-3.5 text-stone-500" />
          <span>Import / JSON</span>
        </button>

        {/* Quick Download JSON */}
        <button
          type="button"
          onClick={onQuickDownload}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-200 hover:bg-stone-50 text-stone-700 rounded text-xs font-medium transition cursor-pointer"
          title="Download current data as JSON"
        >
          <Download className="w-3.5 h-3.5 text-stone-500" />
          <span className="hidden md:inline">Download JSON</span>
        </button>

        {/* Print / Save as PDF */}
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-semibold shadow-xs transition cursor-pointer"
          title="Open browser print dialog to print on A4 or Save as PDF"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print / Save as PDF</span>
        </button>
      </div>
    </header>
  );
};
