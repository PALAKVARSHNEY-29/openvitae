"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { CVData } from "@/lib/cv-schema";
import { CVDocument } from "@/components/cv/CVDocument";
import { EditorHeader } from "./EditorHeader";
import { ImportExportModal } from "./ImportExportModal";
import { ProfileTab } from "./tabs/ProfileTab";
import { EducationTab } from "./tabs/EducationTab";
import { SkillsTab } from "./tabs/SkillsTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { CertificationsTab } from "./tabs/CertificationsTab";
import { AchievementsTab } from "./tabs/AchievementsTab";
import { LeadershipTab } from "./tabs/LeadershipTab";
import { ExperienceTab } from "./tabs/ExperienceTab";
import { PrivacyTab } from "./tabs/PrivacyTab";
import { PresentationTab } from "./tabs/PresentationTab";

import {
  User,
  GraduationCap,
  Cpu,
  FolderGit2,
  Award,
  Trophy,
  Users,
  Briefcase,
  Shield,
  Sliders,
  Printer,
  Eye,
  Edit3,
} from "lucide-react";

interface CVBuilderAppProps {
  initialData: CVData;
  cvId?: string;
  initialTitle?: string;
}

type TabKey =
  | "presentation"
  | "profile"
  | "education"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "achievements"
  | "leadership"
  | "privacy";

export const CVBuilderApp: React.FC<CVBuilderAppProps> = ({
  initialData,
  cvId = "default",
  initialTitle = "Primary Resume",
}) => {
  const [data, setData] = useState<CVData>(initialData);
  const [docTitle, setDocTitle] = useState<string>(initialTitle);
  const [activeTab, setActiveTab] = useState<TabKey>("presentation");
  const [zoom, setZoom] = useState<number>(0.95);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [showPrintHint, setShowPrintHint] = useState(true);
  const [dbSaveStatus, setDbSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const storageKey = `cv_builder_draft_v4_${cvId}`;

  // Purge any legacy cached drafts from previous versions and restore current CV draft
  useEffect(() => {
    try {
      localStorage.removeItem("cv_builder_draft_v3");
      localStorage.removeItem("cv_builder_draft_v2");
      localStorage.removeItem("cv_builder_draft_v1");
    } catch {
      // Ignore
    }

    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          setData(parsed);
        }
      } catch (e) {
        console.warn("Could not read local draft from storage:", e);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [storageKey]);

  // Save to localStorage whenever data changes
  const handleDataChange = useCallback(
    (updated: CVData) => {
      setData(updated);
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch (e) {
        console.warn("Could not persist draft to storage:", e);
      }
    },
    [storageKey]
  );

  // Check if current data differs from initial
  const isDraft = useMemo(() => {
    return JSON.stringify(data) !== JSON.stringify(initialData);
  }, [data, initialData]);

  // Switch template seamlessly preserving all underlying data
  const handleSwitchTemplate = (templateId: "jakes" | "modern") => {
    const updated = {
      ...data,
      presentation: {
        ...data.presentation,
        templateId,
        layout: templateId === "jakes" ? ("classic-single" as const) : ("editorial-two-col" as const),
      },
    };
    handleDataChange(updated);
  };

  // Save changes to SQLite database via API
  const handleSaveToDb = async () => {
    setDbSaveStatus("saving");
    try {
      const response = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data,
          id: cvId,
          title: docTitle,
          template: data.presentation.templateId || "modern",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to persist to SQLite database");
      }

      setDbSaveStatus("saved");
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      setTimeout(() => setDbSaveStatus("idle"), 4000);
    } catch (error) {
      console.error("[CVBuilder] Save to database error:", error);
      setDbSaveStatus("error");
      setTimeout(() => setDbSaveStatus("idle"), 5000);
    }
  };

  // Reset to template defaults and reset SQLite database
  const handleReset = async () => {
    if (
      window.confirm(
        "Are you sure you want to reset this CV back to synthetic template defaults? Any uncommitted changes in browser storage will be discarded."
      )
    ) {
      try {
        await fetch(`/api/cv?id=${cvId === "default" ? "default-reset" : cvId}`, { method: "DELETE" });
      } catch (e) {
        console.warn("Could not reset database:", e);
      }
      setData(initialData);
      setDbSaveStatus("idle");
      setLastSavedAt(null);
      try {
        localStorage.removeItem(storageKey);
      } catch (e) {
        console.warn("Could not clear storage:", e);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleQuickDownload = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    const fileName = (data.profile.fullName.trim() || "resume")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    downloadAnchor.setAttribute("download", `resume-${fileName}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const tabs: { key: TabKey; label: string; icon: React.FC<{ className?: string }> }[] = [
    { key: "presentation", label: "Design & Style", icon: Sliders },
    { key: "profile", label: "Profile", icon: User },
    { key: "education", label: "Education", icon: GraduationCap },
    { key: "experience", label: "Experience", icon: Briefcase },
    { key: "projects", label: "Projects", icon: FolderGit2 },
    { key: "skills", label: "Skills", icon: Cpu },
    { key: "certifications", label: "Credentials", icon: Award },
    { key: "achievements", label: "Activities", icon: Trophy },
    { key: "leadership", label: "Leadership", icon: Users },
    { key: "privacy", label: "Privacy", icon: Shield },
  ];

  return (
    <div className="h-screen w-screen flex flex-col bg-stone-100 text-stone-900 font-sans overflow-hidden print:h-auto print:w-auto print:overflow-visible print:bg-white print:block">
      {/* Top Application Bar - fixed / shrink-0 */}
      <div className="shrink-0 z-40">
        <EditorHeader
          currentData={data}
          cvId={cvId}
          docTitle={docTitle}
          onTitleChange={setDocTitle}
          isDraft={isDraft}
          zoom={zoom}
          setZoom={setZoom}
          onOpenImportModal={() => setIsImportModalOpen(true)}
          onReset={handleReset}
          onPrint={handlePrint}
          onQuickDownload={handleQuickDownload}
          onSaveToDb={handleSaveToDb}
          onSwitchTemplate={handleSwitchTemplate}
          dbSaveStatus={dbSaveStatus}
          lastSavedAt={lastSavedAt}
        />
      </div>

      {/* Advisory & Print Tips Banner */}
      {showPrintHint && (
        <div className="shrink-0 bg-stone-200/90 border-b border-stone-300 px-4 py-2 text-[11px] text-stone-700 flex items-center justify-between gap-3 no-print z-30">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 font-semibold text-stone-900">
              <Printer className="w-3.5 h-3.5" />
              A4 Print & PDF Guide:
            </span>
            <span>
              Destination: <strong>&ldquo;Save as PDF&rdquo;</strong>, Paper size: <strong>A4</strong>, Scale: <strong>100%</strong>, and uncheck <strong>&ldquo;Headers and footers&rdquo;</strong>.
            </span>
            <span className="text-stone-400 hidden md:inline">•</span>
            <span className="text-stone-600 hidden md:inline">
              Changes persist in SQLite. Click <strong>Save to DB</strong> to sync anytime.
            </span>
          </div>
          <button
            onClick={() => setShowPrintHint(false)}
            className="text-stone-500 hover:text-stone-800 text-[10px] shrink-0 font-medium cursor-pointer"
            title="Dismiss banner"
          >
            Dismiss ×
          </button>
        </div>
      )}

      {/* Mobile View Switcher */}
      <div className="shrink-0 lg:hidden flex items-center border-b border-stone-200 bg-white px-3 py-2 justify-center gap-2 no-print z-30">
        <button
          type="button"
          onClick={() => setMobileView("editor")}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
            mobileView === "editor"
              ? "bg-stone-900 text-white"
              : "bg-stone-100 text-stone-700 hover:bg-stone-200"
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          Edit CV Details
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
            mobileView === "preview"
              ? "bg-stone-900 text-white"
              : "bg-stone-100 text-stone-700 hover:bg-stone-200"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Live A4 Preview
        </button>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 min-h-0 flex overflow-hidden print:h-auto print:overflow-visible print:block">
        {/* Left Column: Editor Controls */}
        <aside
          className={`editor-sidebar w-full lg:w-[480px] xl:w-[520px] h-full bg-white border-r border-stone-200 flex flex-col min-h-0 shrink-0 no-print ${
            mobileView === "preview" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Section Tabs Navigation */}
          <div className="shrink-0 flex items-center overflow-x-auto border-b border-stone-200 px-2 py-1.5 bg-stone-50 gap-1 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? "bg-white text-stone-900 shadow-2xs font-semibold border border-stone-200"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/70"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-stone-900" : "text-stone-500"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Form Body */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
            {activeTab === "presentation" && (
              <PresentationTab
                presentation={data.presentation}
                onChange={(pres) => handleDataChange({ ...data, presentation: pres })}
              />
            )}
            {activeTab === "profile" && (
              <ProfileTab
                profile={data.profile}
                onChange={(prof) => handleDataChange({ ...data, profile: prof })}
                presentation={data.presentation}
                onPresentationChange={(pres) => handleDataChange({ ...data, presentation: pres })}
              />
            )}
            {activeTab === "education" && (
              <EducationTab
                education={data.education}
                onChange={(edu) => handleDataChange({ ...data, education: edu })}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceTab
                experience={data.experience}
                onChange={(exp) => handleDataChange({ ...data, experience: exp })}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsTab
                projects={data.projects}
                onChange={(projs) => handleDataChange({ ...data, projects: projs })}
              />
            )}
            {activeTab === "skills" && (
              <SkillsTab
                skills={data.skills}
                onChange={(sks) => handleDataChange({ ...data, skills: sks })}
              />
            )}
            {activeTab === "certifications" && (
              <CertificationsTab
                certifications={data.certifications}
                onChange={(certs) => handleDataChange({ ...data, certifications: certs })}
              />
            )}
            {activeTab === "achievements" && (
              <AchievementsTab
                achievements={data.achievements}
                onChange={(achs) => handleDataChange({ ...data, achievements: achs })}
              />
            )}
            {activeTab === "leadership" && (
              <LeadershipTab
                leadership={data.leadership}
                onChange={(leads) => handleDataChange({ ...data, leadership: leads })}
              />
            )}
            {activeTab === "privacy" && (
              <PrivacyTab
                privacy={data.privacy}
                onChange={(priv) => handleDataChange({ ...data, privacy: priv })}
              />
            )}
          </div>
        </aside>

        {/* Right Column: CV Preview Pane */}
        <main
          className={`cv-preview-pane flex-1 min-h-0 bg-stone-200/70 overflow-y-auto p-4 sm:p-8 flex justify-center items-start print:p-0 print:m-0 print:bg-white print:overflow-visible print:block ${
            mobileView === "editor" ? "hidden lg:flex" : "flex"
          }`}
        >
          <div
            className="cv-preview-zoom-wrapper transition-transform duration-100 origin-top flex justify-center w-full"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
            }}
          >
            <CVDocument data={data} />
          </div>
        </main>
      </div>

      {/* JSON Import/Export Modal */}
      {isImportModalOpen && (
        <ImportExportModal
          isOpen={isImportModalOpen}
          currentData={data}
          onImport={(imported) => {
            handleDataChange(imported);
            setIsImportModalOpen(false);
          }}
          onClose={() => setIsImportModalOpen(false)}
        />
      )}
    </div>
  );
};
