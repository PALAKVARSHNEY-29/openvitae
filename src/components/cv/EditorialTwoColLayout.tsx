"use client";

import React from "react";
import { CVData } from "@/lib/cv-schema";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { EducationSection } from "./EducationSection";
import { ProjectsSection } from "./ProjectsSection";
import { ExperienceSection } from "./ExperienceSection";
import { LeadershipSection } from "./LeadershipSection";
import { AchievementsSection } from "./AchievementsSection";
import { isValidUrl, sanitizeUrl, formatUrlDisplay } from "@/lib/cv-utils";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface EditorialTwoColLayoutProps {
  data: CVData;
}

export const EditorialTwoColLayout: React.FC<EditorialTwoColLayoutProps> = ({ data }) => {
  const visibility = data.presentation.sectionVisibility || {};
  const { profile, privacy } = data;
  const headline = profile.professionalHeadline || profile.headline || "";

  // Modern template design configuration
  const config = data.presentation.designConfig?.modern || {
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

  // Color inversion logic (swaps backgrounds and text colors cleanly with high contrast)
  const effectiveMainBg = config.isInverted ? config.sidebarBg : config.mainBg;
  const effectiveSidebarBg = config.isInverted ? config.mainBg : config.sidebarBg;
  const effectiveMainText = config.isInverted ? "#1c1917" : config.bodyTextColor;
  const effectiveSidebarText = config.isInverted ? "#1c1917" : config.bodyTextColor;
  const effectiveHeaderBg = config.headerBg;

  const fontClass =
    config.fontFamily === "serif"
      ? "font-serif"
      : config.fontFamily === "mono"
      ? "font-mono"
      : "font-sans";

  const isSidebarRight = config.sidebarPosition === "right";
  const sidebarWidthPercent = `${Math.min(42, Math.max(20, config.sidebarWidth))}%`;

  const visibleDemographics = [
    privacy.showDateOfBirth && privacy.dateOfBirth?.trim()
      ? { label: "Date of Birth", value: privacy.dateOfBirth.trim() }
      : null,
    privacy.showAge && privacy.age?.trim()
      ? { label: "Age", value: privacy.age.trim() }
      : null,
    privacy.showGender && privacy.gender?.trim()
      ? { label: "Gender", value: privacy.gender.trim() }
      : null,
    privacy.showReligion && privacy.religion?.trim()
      ? { label: "Religion", value: privacy.religion.trim() }
      : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const hasContact = Boolean(
    profile.email?.trim() ||
    profile.phone?.trim() ||
    profile.location?.trim() ||
    profile.githubUrl?.trim() ||
    profile.linkedinUrl?.trim() ||
    profile.portfolioUrl?.trim()
  );

  return (
    <div
      className={`w-full flex flex-col md:flex-row print:flex-row items-stretch min-h-full ${fontClass} ${
        isSidebarRight ? "md:flex-row-reverse print:flex-row-reverse" : ""
      }`}
    >
      {/* ─── SIDEBAR PANEL ─── */}
      <aside
        className={`w-full shrink-0 p-6 sm:p-7 flex flex-col space-y-6 ${
          isSidebarRight
            ? "border-t md:border-t-0 md:border-l print:border-t-0 print:border-l"
            : "border-b md:border-b-0 md:border-r print:border-b-0 print:border-r"
        }`}
        style={{
          width: sidebarWidthPercent,
          backgroundColor: effectiveSidebarBg,
          borderColor: config.accentColor + "33",
          color: effectiveSidebarText,
        }}
      >
        {/* Optional Photo: when disabled, container is completely omitted and space is reclaimed */}
        {data.presentation.showPhotoPlaceholder && (
          <div className="flex flex-col items-center justify-center pt-1 pb-2">
            <PhotoPlaceholder
              show={data.presentation.showPhotoPlaceholder}
              photoUrl={data.presentation.photoUrl}
            />
          </div>
        )}

        {/* Contact Information */}
        {hasContact && (
          <div className="space-y-3">
            <h3
              className="text-[12px] font-bold uppercase tracking-wider pb-1.5 border-b"
              style={{
                borderColor: config.accentColor + "40",
                color: config.headingColor,
              }}
            >
              Contact
            </h3>

            <div className="space-y-2.5 text-xs">
              {profile.phone?.trim() && (
                <div className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <a
                    href={`tel:${profile.phone.trim()}`}
                    className="hover:underline font-medium leading-snug"
                  >
                    {profile.phone.trim()}
                  </a>
                </div>
              )}

              {profile.email?.trim() && (
                <div className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <a
                    href={`mailto:${profile.email.trim()}`}
                    className="hover:underline font-medium break-all leading-snug"
                  >
                    {profile.email.trim()}
                  </a>
                </div>
              )}

              {profile.location?.trim() && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <span className="font-medium leading-snug">
                    {profile.location.trim()}
                  </span>
                </div>
              )}

              {isValidUrl(profile.linkedinUrl) && (
                <div className="flex items-start gap-2">
                  <LinkedinIcon className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <a
                    href={sanitizeUrl(profile.linkedinUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-medium break-all leading-snug"
                  >
                    {formatUrlDisplay(profile.linkedinUrl)}
                  </a>
                </div>
              )}

              {isValidUrl(profile.githubUrl) && (
                <div className="flex items-start gap-2">
                  <GithubIcon className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <a
                    href={sanitizeUrl(profile.githubUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-medium break-all leading-snug"
                  >
                    {formatUrlDisplay(profile.githubUrl)}
                  </a>
                </div>
              )}

              {isValidUrl(profile.portfolioUrl) && (
                <div className="flex items-start gap-2">
                  <Globe className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                  <a
                    href={sanitizeUrl(profile.portfolioUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-medium break-all leading-snug"
                  >
                    {formatUrlDisplay(profile.portfolioUrl)}
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Skills */}
        {visibility.skills !== false && data.skills && data.skills.length > 0 && (
          <div className="space-y-2.5">
            <h3
              className="text-[12px] font-bold uppercase tracking-wider pb-1.5 border-b"
              style={{
                borderColor: config.accentColor + "40",
                color: config.headingColor,
              }}
            >
              Skills & Foundations
            </h3>

            <div className="space-y-2 text-xs leading-relaxed">
              {data.skills.map((cat) => {
                if (!cat.items || cat.items.length === 0) return null;

                const formattedItems = cat.items.map((item) => {
                  const name = typeof item === "string" ? item : item.name;
                  const level = typeof item !== "string" && item.level?.trim() ? ` (${item.level})` : "";
                  return `${name}${level}`;
                });

                return (
                  <div key={cat.id} className="cv-entry break-inside-avoid space-y-0.5">
                    <div
                      className="font-bold text-[10.5px] uppercase tracking-wide"
                      style={{ color: config.headingColor }}
                    >
                      {cat.categoryName}
                    </div>
                    <div className="flex items-start gap-1.5 text-[11px] leading-snug">
                      <span className="font-bold select-none leading-none mt-1 shrink-0">•</span>
                      <span>{formattedItems.join(", ")}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Certifications */}
        {visibility.certifications !== false && data.certifications && data.certifications.length > 0 && (
          <div className="cv-entry break-inside-avoid space-y-2.5">
            <h3
              className="text-[12px] font-bold uppercase tracking-wider pb-1.5 border-b"
              style={{
                borderColor: config.accentColor + "40",
                color: config.headingColor,
              }}
            >
              Certifications
            </h3>

            <div className="space-y-2.5 text-xs">
              {data.certifications.map((c) => (
                <div key={c.id} className="cv-entry">
                  <div className="font-bold text-[11.5px] leading-snug" style={{ color: config.headingColor }}>
                    {c.title}
                  </div>
                  <div className="text-[11px] mt-0.5 flex justify-between opacity-90">
                    <span>{c.issuer || "Certificate"}</span>
                    {c.date && <span className="font-mono">{c.date}</span>}
                  </div>
                  {c.description && (
                    <p className="text-[10.5px] mt-0.5 leading-snug opacity-80">
                      {c.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Optional Demographics */}
        {visibleDemographics.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-dashed" style={{ borderColor: config.accentColor + "40" }}>
            <h3 className="text-[11px] font-bold uppercase tracking-wider" style={{ color: config.headingColor }}>
              Personal Info
            </h3>
            <div className="space-y-1 text-xs">
              {visibleDemographics.map((demo, idx) => (
                <div key={idx} className="flex justify-between text-[11px]">
                  <span className="opacity-80">{demo.label}:</span>
                  <span className="font-semibold">{demo.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* ─── MAIN COLUMN ─── */}
      <main
        className="flex-1 min-w-0 flex flex-col"
        style={{
          backgroundColor: effectiveMainBg,
          color: effectiveMainText,
        }}
      >
        {/* Top Header Banner (Optional) */}
        {config.showHeader && (
          <header
            className="w-full px-8 flex flex-col items-center justify-center text-center shrink-0 border-b"
            style={{
              paddingTop: `${Math.max(1.5, config.headerHeight * 0.25)}rem`,
              paddingBottom: `${Math.max(1.5, config.headerHeight * 0.25)}rem`,
              backgroundColor: effectiveHeaderBg,
              borderColor: config.accentColor + "33",
            }}
          >
            <h1
              className="text-2xl sm:text-[32px] font-extrabold uppercase tracking-wide leading-tight"
              style={{ color: config.nameColor }}
            >
              {profile.fullName.trim() || "Candidate Full Name"}
            </h1>

            {/* Clean horizontal divider rule */}
            <div
              className="w-28 sm:w-36 my-2 h-[1.5px]"
              style={{ backgroundColor: config.accentColor }}
            />

            {headline.trim() && (
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                style={{ color: config.headingColor }}
              >
                {headline.trim()}
              </p>
            )}
          </header>
        )}

        {/* Main Content Body */}
        <div className="flex-1 p-6 sm:p-8 space-y-6">
          {/* Fallback Name if Header is disabled */}
          {!config.showHeader && (
            <div className="border-b pb-3 mb-2" style={{ borderColor: config.accentColor + "33" }}>
              <h1 className="text-2xl font-bold uppercase" style={{ color: config.nameColor }}>
                {profile.fullName.trim() || "Candidate Full Name"}
              </h1>
              {headline.trim() && (
                <p className="text-xs font-semibold uppercase tracking-wider mt-0.5" style={{ color: config.headingColor }}>
                  {headline.trim()}
                </p>
              )}
            </div>
          )}

          {/* Profile / Summary */}
          {visibility.summary !== false && profile.showSummary && profile.summary?.trim() && (
            <section className="cv-entry break-inside-avoid">
              <h2
                className="cv-section-heading text-xs font-bold uppercase tracking-wider pb-1 mb-2.5 border-b-2"
                style={{
                  borderColor: config.accentColor,
                  color: config.headingColor,
                }}
              >
                Profile
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-justify" style={{ color: effectiveMainText }}>
                {profile.summary.trim()}
              </p>
            </section>
          )}

          {/* Education */}
          {visibility.education !== false && (
            <EducationSection
              education={data.education}
              themeAccent={config.accentColor}
              printEmptyLines={data.presentation.printEmptyEducationLines}
            />
          )}

          {/* Experience */}
          {visibility.experience !== false && data.experience && data.experience.length > 0 && (
            <ExperienceSection experience={data.experience} themeAccent={config.accentColor} />
          )}

          {/* Projects */}
          {visibility.projects !== false && (
            <ProjectsSection projects={data.projects} themeAccent={config.accentColor} />
          )}

          {/* Leadership */}
          {visibility.leadership !== false && (
            <LeadershipSection leadership={data.leadership} themeAccent={config.accentColor} />
          )}

          {/* Achievements */}
          {visibility.achievements !== false && (
            <AchievementsSection achievements={data.achievements} themeAccent={config.accentColor} />
          )}
        </div>
      </main>
    </div>
  );
};
