"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CVListItem } from "@/server/cv-repository";
import {
  Plus,
  Copy,
  Trash2,
  Edit3,
  Check,
  Clock,
  Sparkles,
  Loader2,
  X,
  FileCheck,
  FileText,
} from "lucide-react";

interface DashboardViewProps {
  initialItems: CVListItem[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({ initialItems }) => {
  const router = useRouter();
  const [items, setItems] = useState<CVListItem[]>(initialItems);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<"jakes" | "modern">("modern");
  const [isCreating, setIsCreating] = useState(false);
  const [isSeedingSample, setIsSeedingSample] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  // Refresh items from API
  const refreshItems = async () => {
    try {
      const res = await fetch("/api/cv");
      if (res.ok) {
        const data = await res.json();
        if (data.items) {
          setItems(data.items);
        }
      }
    } catch (e) {
      console.warn("Failed to refresh items:", e);
    }
  };

  // Load Synthetic Sample Resume
  const handleLoadSample = async () => {
    setIsSeedingSample(true);
    try {
      const res = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "seed_sample", template: "modern" }),
      });
      if (!res.ok) throw new Error("Failed to load sample");
      await refreshItems();
    } catch (err) {
      alert("Error loading sample resume.");
      console.error(err);
    } finally {
      setIsSeedingSample(false);
    }
  };

  // Create New CV Handler
  const handleCreateCV = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const title = newTitle.trim() || (selectedTemplate === "jakes" ? "Classic ATS Resume" : "Modern Sidebar CV");
      const res = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          title,
          template: selectedTemplate,
        }),
      });

      if (!res.ok) throw new Error("Failed to create CV");
      const data = await res.json();
      setIsCreateModalOpen(false);
      setNewTitle("");
      router.push(`/editor/${encodeURIComponent(data.id)}`);
    } catch (err) {
      alert("Error creating CV. Please try again.");
      console.error(err);
      setIsCreating(false);
    }
  };

  // Duplicate CV Handler
  const handleDuplicate = async (id: string) => {
    setActionLoadingId(id);
    try {
      const res = await fetch("/api/cv/duplicate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) throw new Error("Duplicate failed");
      await refreshItems();
    } catch (err) {
      alert("Error duplicating CV.");
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  // Delete CV Handler
  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
      return;
    }

    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/cv?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");
      await refreshItems();
    } catch (err) {
      alert("Error deleting CV.");
      console.error(err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 font-sans flex flex-col">
      {/* ─── Top Application Navbar ─── */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-stone-900 text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm">
              OV
            </div>
            <div>
              <h1 className="font-bold text-stone-900 text-base sm:text-lg leading-tight font-serif">
                OpenVitae
              </h1>
              <p className="text-[11px] text-stone-500">
                Multi-Template Resume Creation Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setNewTitle("");
                setSelectedTemplate("modern");
                setIsCreateModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─── Main Content ─── */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Banner Section */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-serif">
              Your Resume Documents
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Manage, design, and print your resumes with instant template switching and SQLite persistence.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-500 bg-stone-200/60 px-3 py-1.5 rounded-full self-start sm:self-auto">
            <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{items.length} Resume{items.length === 1 ? "" : "s"} Available</span>
          </div>
        </div>

        {/* ─── CV Cards Grid or Empty State ─── */}
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200/80 p-10 sm:p-14 text-center shadow-xs max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-stone-100 border border-stone-200/60 flex items-center justify-center mx-auto text-stone-500 mb-4">
              <FileText className="w-8 h-8 text-stone-600" />
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              No Resumes in Database
            </h3>
            <p className="text-stone-500 text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Your resume collection currently contains 0 documents. Create a new custom resume from scratch or restore a synthetic sample template.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setNewTitle("");
                  setSelectedTemplate("modern");
                  setIsCreateModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create New CV</span>
              </button>
              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isSeedingSample}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold shadow-xs transition cursor-pointer"
              >
                {isSeedingSample ? (
                  <Loader2 className="w-4 h-4 animate-spin text-stone-500" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-500" />
                )}
                <span>Load Sample Template</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const isLoading = actionLoadingId === item.id;
            const isJakes = item.template === "jakes";

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-stone-200 shadow-2xs hover:shadow-md transition duration-150 flex flex-col overflow-hidden group"
              >
                {/* Visual Thumbnail Mockup */}
                <Link
                  href={`/editor/${encodeURIComponent(item.id)}`}
                  className="h-44 bg-stone-50 border-b border-stone-100 p-4 flex items-center justify-center relative overflow-hidden group-hover:bg-stone-100/60 transition"
                  title="Open in editor"
                >
                  {isJakes ? (
                    /* Mini Jake's LaTeX Thumbnail */
                    <div className="w-28 h-36 bg-white border border-stone-300 shadow-xs rounded-xs p-2 flex flex-col space-y-1.5 pointer-events-none select-none">
                      <div className="w-16 h-2 bg-stone-800 rounded-xs mx-auto" />
                      <div className="w-20 h-1 bg-stone-300 rounded-xs mx-auto" />
                      <div className="w-full h-px bg-stone-400 mt-1" />
                      <div className="w-12 h-1.5 bg-stone-700 rounded-xs" />
                      <div className="w-full h-1 bg-stone-200 rounded-xs" />
                      <div className="w-4/5 h-1 bg-stone-200 rounded-xs" />
                      <div className="w-full h-px bg-stone-400 mt-1" />
                      <div className="w-14 h-1.5 bg-stone-700 rounded-xs" />
                      <div className="w-full h-1 bg-stone-200 rounded-xs" />
                    </div>
                  ) : (
                    /* Mini Modern Sidebar Thumbnail */
                    <div className="w-28 h-36 bg-white border border-stone-300 shadow-xs rounded-xs flex overflow-hidden pointer-events-none select-none">
                      <div className="w-9 bg-[#c4b5a0] p-1.5 flex flex-col space-y-1 shrink-0">
                        <div className="w-5 h-5 rounded-full bg-white/60 mx-auto" />
                        <div className="w-full h-1 bg-white/50 rounded-xs mt-1" />
                        <div className="w-full h-1 bg-white/50 rounded-xs" />
                        <div className="w-full h-1 bg-white/50 rounded-xs" />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="h-7 bg-[#e8e0d5] flex items-center px-1.5">
                          <div className="w-10 h-1.5 bg-stone-800 rounded-xs" />
                        </div>
                        <div className="p-1.5 flex flex-col space-y-1">
                          <div className="w-10 h-1.5 bg-stone-700 rounded-xs" />
                          <div className="w-full h-1 bg-stone-200 rounded-xs" />
                          <div className="w-4/5 h-1 bg-stone-200 rounded-xs" />
                          <div className="w-12 h-1.5 bg-stone-700 rounded-xs mt-1" />
                          <div className="w-full h-1 bg-stone-200 rounded-xs" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Template Badge on Thumbnail */}
                  <span
                    className={`absolute bottom-2.5 right-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border shadow-2xs ${
                      isJakes
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-[#e8e0d5] text-stone-900 border-[#c4b5a0]"
                    }`}
                  >
                    {isJakes ? "Classic Jake's" : "Modern Sidebar"}
                  </span>
                </Link>

                {/* Card Content & Metadata */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/editor/${encodeURIComponent(item.id)}`}
                        className="font-bold text-stone-900 text-sm sm:text-base hover:text-stone-700 hover:underline leading-snug line-clamp-1"
                      >
                        {item.title}
                      </Link>
                    </div>

                    <p className="text-xs text-stone-500 mt-1 line-clamp-1">
                      {item.candidateName}
                      {item.professionalHeadline ? ` • ${item.professionalHeadline}` : ""}
                    </p>
                  </div>

                  {/* Card Footer: Last Updated + Actions */}
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span suppressHydrationWarning className="text-[11px] text-stone-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(item.updatedAt)}
                    </span>

                    <div className="flex items-center gap-1">
                      {/* Duplicate */}
                      <button
                        type="button"
                        onClick={() => handleDuplicate(item.id)}
                        disabled={isLoading}
                        className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded transition cursor-pointer"
                        title="Duplicate CV"
                      >
                        {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        disabled={isLoading}
                        className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition cursor-pointer"
                        title="Delete CV"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Edit Button */}
                      <Link
                        href={`/editor/${encodeURIComponent(item.id)}`}
                        className="inline-flex items-center gap-1 ml-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium transition"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </main>

      {/* ─── CREATE NEW CV MODAL ─── */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl border border-stone-200 shadow-xl max-w-lg w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-stone-800" />
                <h3 className="font-bold text-stone-900 text-base font-serif">
                  Create New CV Document
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCV} className="space-y-4">
              {/* Document Title */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1">
                  CV Document Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Software Engineer Resume, Academic CV"
                  required
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs sm:text-sm focus:ring-1 focus:ring-stone-900 focus:outline-none"
                />
              </div>

              {/* Template Selection */}
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-2">
                  Choose Starting Template
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Jake's Resume */}
                  <div
                    onClick={() => setSelectedTemplate("jakes")}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition relative ${
                      selectedTemplate === "jakes"
                        ? "border-stone-900 bg-stone-50 ring-1 ring-stone-900"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    {selectedTemplate === "jakes" && (
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-stone-900 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    <div className="font-bold text-stone-900 text-xs">Classic Jake&apos;s Resume</div>
                    <p className="text-[10.5px] text-stone-500 mt-1 leading-snug">
                      Single-column, ATS-friendly LaTeX style. No photos or color sidebars.
                    </p>
                  </div>

                  {/* Modern Sidebar */}
                  <div
                    onClick={() => setSelectedTemplate("modern")}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition relative ${
                      selectedTemplate === "modern"
                        ? "border-stone-900 bg-stone-50 ring-1 ring-stone-900"
                        : "border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    {selectedTemplate === "modern" && (
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-stone-900 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                    <div className="font-bold text-stone-900 text-xs">Modern Sidebar</div>
                    <p className="text-[10.5px] text-stone-500 mt-1 leading-snug">
                      Two-region editorial layout with colored sidebar, header banner, and customizable colors.
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3.5 py-1.5 text-xs text-stone-600 hover:bg-stone-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white rounded-lg text-xs font-semibold shadow-xs transition"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Creating...</span>
                    </>
                  ) : (
                    <span>Create & Open Editor</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
