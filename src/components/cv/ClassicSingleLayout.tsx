"use client";

import React from "react";
import { CVData } from "@/lib/cv-schema";
import { ProfileHeader } from "./ProfileHeader";
import { AboutMeSection } from "./AboutMeSection";
import { EducationSection } from "./EducationSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { CertificationsSection } from "./CertificationsSection";
import { AchievementsSection } from "./AchievementsSection";
import { LeadershipSection } from "./LeadershipSection";
import { ExperienceSection } from "./ExperienceSection";
import { THEME_CONFIGS } from "@/lib/cv-utils";

interface ClassicSingleLayoutProps {
  data: CVData;
}

export const ClassicSingleLayout: React.FC<ClassicSingleLayoutProps> = ({ data }) => {
  const theme = THEME_CONFIGS[data.presentation.theme] || THEME_CONFIGS.taupe;
  const visibility = data.presentation.sectionVisibility || {};

  return (
    <div className="w-full">
      {/* Document Header */}
      <ProfileHeader
        profile={data.profile}
        privacy={data.privacy}
        showPhoto={data.presentation.showPhotoPlaceholder}
        photoUrl={data.presentation.photoUrl}
        themeAccent={theme.accent}
      />

      {/* Profile / Summary Section */}
      {visibility.summary !== false && (
        <AboutMeSection profile={data.profile} themeAccent={theme.accent} />
      )}

      {/* Education & Academic Progression */}
      {visibility.education !== false && (
        <EducationSection
          education={data.education}
          themeAccent={theme.accent}
          printEmptyLines={data.presentation.printEmptyEducationLines}
        />
      )}

      {/* Technical Knowledge & Quantitative Methods */}
      {visibility.skills !== false && (
        <SkillsSection skills={data.skills} themeAccent={theme.accent} />
      )}

      {/* Academic & Software Projects */}
      {visibility.projects !== false && (
        <ProjectsSection projects={data.projects} themeAccent={theme.accent} />
      )}

      {/* Practical Experience / Internships (if any) */}
      {visibility.experience !== false && data.experience && data.experience.length > 0 && (
        <ExperienceSection experience={data.experience} themeAccent={theme.accent} />
      )}

      {/* Certifications & Formal Credentials */}
      {visibility.certifications !== false && (
        <CertificationsSection
          certifications={data.certifications}
          themeAccent={theme.accent}
        />
      )}

      {/* Achievements, Activities & Participation */}
      {visibility.achievements !== false && (
        <AchievementsSection
          achievements={data.achievements}
          themeAccent={theme.accent}
        />
      )}

      {/* Positions of Responsibility / Leadership */}
      {visibility.leadership !== false && (
        <LeadershipSection
          leadership={data.leadership}
          themeAccent={theme.accent}
        />
      )}
    </div>
  );
};
