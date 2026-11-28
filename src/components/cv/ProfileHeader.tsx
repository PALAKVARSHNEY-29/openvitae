"use client";

import React from "react";
import { Profile, PrivacySettings } from "@/lib/cv-schema";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { isValidUrl, sanitizeUrl, formatUrlDisplay } from "@/lib/cv-utils";

interface ProfileHeaderProps {
  profile: Profile;
  privacy: PrivacySettings;
  showPhoto: boolean;
  photoUrl?: string;
  themeAccent: string;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  privacy,
  showPhoto,
  photoUrl,
  themeAccent,
}) => {
  const headline = profile.professionalHeadline || profile.headline || "";

  // Contact items that actually have content
  const contactItems: { key: string; element: React.ReactNode }[] = [];

  if (profile.email?.trim()) {
    contactItems.push({
      key: "email",
      element: (
        <a
          href={`mailto:${profile.email.trim()}`}
          className="hover:underline text-stone-800"
        >
          {profile.email.trim()}
        </a>
      ),
    });
  }

  if (profile.phone?.trim()) {
    contactItems.push({
      key: "phone",
      element: (
        <a
          href={`tel:${profile.phone.trim()}`}
          className="hover:underline text-stone-800"
        >
          {profile.phone.trim()}
        </a>
      ),
    });
  }

  if (profile.location?.trim()) {
    contactItems.push({
      key: "location",
      element: <span className="text-stone-800">{profile.location.trim()}</span>,
    });
  }

  // Public Profile Links
  const linkItems: { key: string; label: string; url: string }[] = [];

  if (isValidUrl(profile.githubUrl)) {
    linkItems.push({
      key: "github",
      label: "GitHub",
      url: profile.githubUrl!,
    });
  }

  if (isValidUrl(profile.linkedinUrl)) {
    linkItems.push({
      key: "linkedin",
      label: "LinkedIn",
      url: profile.linkedinUrl!,
    });
  }

  if (isValidUrl(profile.portfolioUrl)) {
    linkItems.push({
      key: "portfolio",
      label: "Portfolio",
      url: profile.portfolioUrl!,
    });
  }

  // Optional demographic fields (only if individually enabled)
  const visibleDemographics = [
    privacy.showDateOfBirth && privacy.dateOfBirth?.trim()
      ? `DOB: ${privacy.dateOfBirth.trim()}`
      : null,
    privacy.showAge && privacy.age?.trim()
      ? `Age: ${privacy.age.trim()}`
      : null,
    privacy.showGender && privacy.gender?.trim()
      ? `Gender: ${privacy.gender.trim()}`
      : null,
    privacy.showReligion && privacy.religion?.trim()
      ? `Religion: ${privacy.religion.trim()}`
      : null,
  ].filter(Boolean);

  const hasName = Boolean(profile.fullName?.trim());

  return (
    <header className="border-b pb-5 mb-5" style={{ borderColor: "#e2e0d8" }}>
      <div className="flex items-start justify-between gap-6">
        {/* Name, Headline, and Contact */}
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl sm:text-[32px] font-bold tracking-tight text-stone-900 font-serif leading-tight">
            {hasName ? (
              profile.fullName.trim()
            ) : (
              <span className="text-stone-400 font-normal italic font-sans text-2xl">
                [Full Name Placeholder]
              </span>
            )}
          </h1>

          {headline.trim() && (
            <p
              className="text-sm font-medium tracking-wide mt-1.5"
              style={{ color: themeAccent }}
            >
              {headline.trim()}
            </p>
          )}

          {/* Primary Contact Line (Email, Phone, Location) */}
          {contactItems.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-700">
              {contactItems.map((item, idx) => (
                <React.Fragment key={item.key}>
                  {idx > 0 && <span className="text-stone-300 select-none">•</span>}
                  {item.element}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* Professional Links Line (GitHub, LinkedIn, Portfolio) */}
          {linkItems.length > 0 && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600">
              {linkItems.map((item, idx) => (
                <React.Fragment key={item.key}>
                  {idx > 0 && <span className="text-stone-300 select-none">•</span>}
                  <a
                    href={sanitizeUrl(item.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-mono text-[11.5px] text-stone-800"
                  >
                    <span className="font-sans font-medium text-stone-500 mr-1">
                      {item.label}:
                    </span>
                    {formatUrlDisplay(item.url)}
                  </a>
                </React.Fragment>
              ))}
            </div>
          )}

          {/* Optional demographics if toggled by user */}
          {visibleDemographics.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-500 pt-1.5 border-t border-dashed border-stone-200">
              {visibleDemographics.map((demo, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span className="text-stone-300 select-none">•</span>}
                  <span>{demo}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* 35mm x 45mm Photo area */}
        {showPhoto && (
          <div className="shrink-0 self-start pt-0.5">
            <PhotoPlaceholder show={showPhoto} photoUrl={photoUrl} />
          </div>
        )}
      </div>
    </header>
  );
};
