import { z } from "zod";

export const CurriculumPeriodSchema = z.object({
  period: z.string(),
  minor: z.string().optional().default(""),
  genericCourse: z.string().optional().default(""),
  notes: z.string().optional().default(""),
});

// 1. Undergraduate / University Education Record
export const UndergraduateEducationSchema = z.object({
  id: z.string(),
  type: z.literal("undergraduate").default("undergraduate"),
  institution: z.string().default("Pacific Coast University"),
  qualification: z.string().default("B.S. in Computer Science"),
  major: z.string().default("Software Systems & Cloud Computing"),
  currentStudyStage: z.string().default("Senior Year, Expected Graduation May 2026"),
  startYear: z.string().optional().default(""),
  expectedCompletionYear: z.string().optional().default(""),
  cgpaOrResult: z.string().optional().default(""),
  location: z.string().optional().default(""),
  includeInCv: z.boolean().default(true),
  showCurriculumProgression: z.boolean().default(true),
  curriculumProgression: z.array(CurriculumPeriodSchema).default([]),
  relevantCoursework: z.array(z.string()).default([]),
  notes: z.string().optional().default(""),
});

// 2. Senior Secondary (Class XII / High School) Record
export const SeniorSecondaryEducationSchema = z.object({
  id: z.string(),
  type: z.literal("senior_secondary").default("senior_secondary"),
  qualificationTitle: z.string().default("High School Diploma (Advanced STEM Honors)"),
  schoolName: z.string().default(""),
  board: z.string().default(""),
  stream: z.string().default(""),
  passingYear: z.string().default(""),
  result: z.string().default(""),
  location: z.string().default(""),
  includeInCv: z.boolean().default(true),
});

// 3. Secondary (Class X / Middle School) Record
export const SecondaryEducationSchema = z.object({
  id: z.string(),
  type: z.literal("secondary").default("secondary"),
  qualificationTitle: z.string().default("Secondary School Certificate (Class X)"),
  schoolName: z.string().default(""),
  board: z.string().default(""),
  passingYear: z.string().default(""),
  result: z.string().default(""),
  location: z.string().default(""),
  includeInCv: z.boolean().default(true),
});

// 4. General / Additional University or College Record
export const GeneralEducationSchema = z.object({
  id: z.string(),
  type: z.literal("general").default("general"),
  institution: z.string().default(""),
  qualification: z.string().default(""),
  major: z.string().default(""),
  yearOrPeriod: z.string().default(""),
  result: z.string().default(""),
  location: z.string().default(""),
  includeInCv: z.boolean().default(true),
  notes: z.string().optional().default(""),
});

export const EducationItemSchema = z.discriminatedUnion("type", [
  UndergraduateEducationSchema,
  SeniorSecondaryEducationSchema,
  SecondaryEducationSchema,
  GeneralEducationSchema,
]);

export const SkillItemSchema = z.object({
  name: z.string(),
  level: z.string().optional().default(""),
  description: z.string().optional().default(""),
  categoryTag: z.string().optional().default(""),
});

export const SkillCategorySchema = z.object({
  id: z.string(),
  categoryName: z.string(),
  description: z.string().optional().default(""),
  items: z.array(z.union([z.string(), SkillItemSchema])),
});

export const ProjectRecordSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional().default(""),
  role: z.string().optional().default(""),
  period: z.string().optional().default(""),
  dates: z.string().optional().default(""),
  techStack: z.string().optional().default(""),
  technologies: z.array(z.string()).optional().default([]),
  summary: z.string().optional().default(""),
  description: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
  projectUrl: z.string().optional().default(""),
  repositoryUrl: z.string().optional().default(""),
  liveUrl: z.string().optional().default(""),
});

export const ExperienceRecordSchema = z.object({
  id: z.string(),
  role: z.string(),
  organization: z.string(),
  location: z.string().optional().default(""),
  period: z.string().optional().default(""),
  type: z.enum(["internship", "employment", "volunteering", "other"]).optional().default("internship"),
  description: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
});

export const CertificationRecordSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(["certificate", "competition", "license"]).optional().default("certificate"),
  issuer: z.string().optional().default(""),
  date: z.string().optional().default(""),
  description: z.string().optional().default(""),
  verificationUrl: z.string().optional().default(""),
});

export const AchievementRecordSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string().optional().default(""),
  type: z.enum(["team-achievement", "individual-achievement", "participation"]).optional().default("participation"),
  date: z.string().optional().default(""),
  description: z.string().optional().default(""),
});

export const LeadershipRecordSchema = z.object({
  id: z.string(),
  role: z.string(),
  organization: z.string(),
  period: z.string().optional().default(""),
  description: z.string().optional().default(""),
  highlights: z.array(z.string()).optional().default([]),
});

export const CodingProfileSchema = z.object({
  id: z.string(),
  platform: z.string(),
  username: z.string().optional().default(""),
  url: z.string().optional().default(""),
});

export const SpokenLanguageSchema = z.object({
  id: z.string(),
  language: z.string(),
  proficiency: z.string().optional().default(""),
});

export const ProfileSchema = z.object({
  fullName: z.string().default("Jordan Taylor"),
  professionalHeadline: z.string().default("Software Engineer | Distributed Systems & Cloud Infrastructure"),
  headline: z.string().optional(), // backwards compatibility alias
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  githubUrl: z.string().default(""),
  linkedinUrl: z.string().default(""),
  portfolioUrl: z.string().default(""),
  summary: z.string().default(""),
  isSummaryDraft: z.boolean().default(false),
  showSummary: z.boolean().default(true),
});

export const PrivacySettingsSchema = z.object({
  age: z.string().default(""),
  gender: z.string().default(""),
  religion: z.string().default(""),
  dateOfBirth: z.string().default(""),
  showAge: z.boolean().default(false),
  showGender: z.boolean().default(false),
  showReligion: z.boolean().default(false),
  showDateOfBirth: z.boolean().default(false),
});

// Template Customization Schemas
export const ModernDesignConfigSchema = z.object({
  mainBg: z.string().default("#ffffff"),
  sidebarBg: z.string().default("#c4b5a0"),
  headerBg: z.string().default("#e8e0d5"),
  accentColor: z.string().default("#141414"),
  fontFamily: z.enum(["sans", "serif", "mono"]).default("sans"),
  headingColor: z.string().default("#141414"),
  bodyTextColor: z.string().default("#292524"),
  secondaryTextColor: z.string().default("#57534e"),
  nameColor: z.string().default("#141414"),
  sidebarPosition: z.enum(["left", "right"]).default("left"),
  sidebarWidth: z.number().min(20).max(40).default(32),
  headerHeight: z.number().min(4).max(16).default(8),
  showHeader: z.boolean().default(true),
  isInverted: z.boolean().default(false),
});

export const JakesDesignConfigSchema = z.object({
  fontFamily: z.enum(["sans", "serif", "mono"]).default("serif"),
  headingColor: z.string().default("#000000"),
  bodyTextColor: z.string().default("#111827"),
  accentColor: z.string().default("#000000"),
  sectionDivider: z.boolean().default(true),
});

export const TemplateDesignConfigSchema = z.object({
  modern: ModernDesignConfigSchema.default({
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
  }),
  jakes: JakesDesignConfigSchema.default({
    fontFamily: "serif",
    headingColor: "#000000",
    bodyTextColor: "#111827",
    accentColor: "#000000",
    sectionDivider: true,
  }),
});

export const PresentationSettingsSchema = z.object({
  templateId: z.enum(["jakes", "modern"]).default("modern"),
  theme: z.enum(["taupe", "olive", "bronze", "charcoal", "navy-slate"]).default("taupe"),
  layout: z.enum(["classic-single", "editorial-two-col"]).default("editorial-two-col"),
  showPhotoPlaceholder: z.boolean().default(false), // Disabled by default
  photoUrl: z.string().optional().default(""),
  printEmptyEducationLines: z.boolean().default(false),
  typography: z.enum(["system-sans", "editorial-serif"]).default("system-sans"),
  skillsFormat: z.enum(["compact-grouped", "individual-lines"]).default("compact-grouped"),
  designConfig: TemplateDesignConfigSchema.default({
    modern: {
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
    },
    jakes: {
      fontFamily: "serif",
      headingColor: "#000000",
      bodyTextColor: "#111827",
      accentColor: "#000000",
      sectionDivider: true,
    },
  }),
  sectionVisibility: z.record(z.string(), z.boolean()).default({
    summary: true,
    education: true,
    skills: true,
    projects: true,
    certifications: true,
    achievements: true,
    leadership: true,
    experience: true,
    demographics: false,
    codingProfiles: false,
    spokenLanguages: false,
  }),
});

export const CVSchema = z.object({
  schemaVersion: z.string().default("2.0.0"),
  profile: ProfileSchema,
  privacy: PrivacySettingsSchema,
  presentation: PresentationSettingsSchema,
  education: z.array(EducationItemSchema).default([]),
  skills: z.array(SkillCategorySchema).default([]),
  projects: z.array(ProjectRecordSchema).default([]),
  experience: z.array(ExperienceRecordSchema).default([]),
  certifications: z.array(CertificationRecordSchema).default([]),
  achievements: z.array(AchievementRecordSchema).default([]),
  leadership: z.array(LeadershipRecordSchema).default([]),
  codingProfiles: z.array(CodingProfileSchema).default([]),
  spokenLanguages: z.array(SpokenLanguageSchema).default([]),
  openSource: z.array(z.record(z.string(), z.any())).default([]),
  publications: z.array(z.record(z.string(), z.any())).default([]),
  additionalSections: z.array(z.record(z.string(), z.any())).default([]),
});

export type CVData = z.infer<typeof CVSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
export type PrivacySettings = z.infer<typeof PrivacySettingsSchema>;
export type PresentationSettings = z.infer<typeof PresentationSettingsSchema>;
export type ModernDesignConfig = z.infer<typeof ModernDesignConfigSchema>;
export type JakesDesignConfig = z.infer<typeof JakesDesignConfigSchema>;
export type TemplateDesignConfig = z.infer<typeof TemplateDesignConfigSchema>;
export type EducationItem = z.infer<typeof EducationItemSchema>;
export type UndergraduateEducation = z.infer<typeof UndergraduateEducationSchema>;
export type SeniorSecondaryEducation = z.infer<typeof SeniorSecondaryEducationSchema>;
export type SecondaryEducation = z.infer<typeof SecondaryEducationSchema>;
export type GeneralEducation = z.infer<typeof GeneralEducationSchema>;
export type CurriculumPeriod = z.infer<typeof CurriculumPeriodSchema>;
export type SkillCategory = z.infer<typeof SkillCategorySchema>;
export type SkillItem = z.infer<typeof SkillItemSchema>;
export type ProjectRecord = z.infer<typeof ProjectRecordSchema>;
export type ExperienceRecord = z.infer<typeof ExperienceRecordSchema>;
export type CertificationRecord = z.infer<typeof CertificationRecordSchema>;
export type AchievementRecord = z.infer<typeof AchievementRecordSchema>;
export type LeadershipRecord = z.infer<typeof LeadershipRecordSchema>;
export type CodingProfile = z.infer<typeof CodingProfileSchema>;
export type SpokenLanguage = z.infer<typeof SpokenLanguageSchema>;

export type ValidationResult =
  | { success: true; data: CVData }
  | { success: false; errors: string[] };

/**
 * Normalizes incoming CV data from legacy format into the modern schema.
 * Ensures Class X, Class XII, and Undergraduate records are correctly typed.
 */
export function normalizeCVData(raw: unknown): Record<string, unknown> | unknown {
  if (!raw || typeof raw !== "object") return raw;
  const clone = structuredClone(raw) as Record<string, unknown>;

  // Normalize Profile headline
  if (clone.profile && typeof clone.profile === "object") {
    const profile = clone.profile as Record<string, unknown>;
    if (!profile.professionalHeadline && profile.headline) {
      profile.professionalHeadline = profile.headline;
    }
  }

  // Normalize Presentation templateId & designConfig
  if (clone.presentation && typeof clone.presentation === "object") {
    const pres = clone.presentation as Record<string, unknown>;
    if (!pres.templateId) {
      pres.templateId = pres.layout === "classic-single" ? "jakes" : "modern";
    }
    if (!pres.designConfig || typeof pres.designConfig !== "object") {
      pres.designConfig = {
        modern: {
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
        },
        jakes: {
          fontFamily: "serif",
          headingColor: "#000000",
          bodyTextColor: "#111827",
          accentColor: "#000000",
          sectionDivider: true,
        },
      };
    }
  }

  // Normalize Education items
  if (Array.isArray(clone.education)) {
    clone.education = clone.education.map((item: unknown) => {
      if (!item || typeof item !== "object") return item;
      const rec = item as Record<string, unknown>;

      // Already has a valid type
      if (
        rec.type === "undergraduate" ||
        rec.type === "senior_secondary" ||
        rec.type === "secondary" ||
        rec.type === "general"
      ) {
        return rec;
      }

      // Convert from legacy EducationRecord
      const id = String(rec.id || "");
      const deg = String(rec.degree || "");

      if (id.includes("undergrad") || deg.toLowerCase().includes("b.s") || deg.toLowerCase().includes("bachelor")) {
        return {
          id: id || `edu-${Math.random().toString(36).substring(2, 7)}`,
          type: "undergraduate",
          institution: rec.institution || "Pacific Coast University",
          qualification: rec.degree || "B.S. in Computer Science",
          major: rec.stream || "Computer Science",
          currentStudyStage: rec.currentStanding || "",
          startYear: rec.startYear || "",
          expectedCompletionYear: rec.endYear || rec.passingYear || "",
          cgpaOrResult: rec.cgpaOrPercentage || "",
          location: rec.location || "",
          includeInCv: rec.includeInCv ?? true,
          showCurriculumProgression: true,
          curriculumProgression: rec.curriculumPeriods || [],
          relevantCoursework: rec.relevantCoursework || [],
          notes: rec.notes || "",
        };
      }

      if (id.includes("12") || deg.includes("XII") || deg.toLowerCase().includes("senior")) {
        return {
          id: id || `edu-${Math.random().toString(36).substring(2, 7)}`,
          type: "senior_secondary",
          qualificationTitle: rec.degree || "High School Diploma (Advanced STEM)",
          schoolName: rec.institution || "",
          board: rec.board || "",
          stream: rec.stream || "",
          passingYear: rec.passingYear || rec.endYear || "",
          result: rec.cgpaOrPercentage || "",
          location: rec.location || "",
          includeInCv: rec.includeInCv ?? true,
        };
      }

      if (id.includes("10") || deg.includes("X") || deg.toLowerCase().includes("secondary")) {
        return {
          id: id || `edu-${Math.random().toString(36).substring(2, 7)}`,
          type: "secondary",
          qualificationTitle: rec.degree || "Secondary School Certificate (Class X)",
          schoolName: rec.institution || "",
          board: rec.board || "",
          passingYear: rec.passingYear || rec.endYear || "",
          result: rec.cgpaOrPercentage || "",
          location: rec.location || "",
          includeInCv: rec.includeInCv ?? true,
        };
      }

      return {
        id: id || `edu-${Math.random().toString(36).substring(2, 7)}`,
        type: "general",
        institution: rec.institution || "",
        qualification: rec.degree || "",
        major: rec.stream || "",
        yearOrPeriod: rec.passingYear || rec.endYear || "",
        result: rec.cgpaOrPercentage || "",
        location: rec.location || "",
        includeInCv: rec.includeInCv ?? true,
        notes: rec.notes || "",
      };
    });
  }

  return clone;
}

export function validateCV(input: unknown): ValidationResult {
  const normalized = normalizeCVData(input);
  const result = CVSchema.safeParse(normalized);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const errors = result.error.issues.map(
    (issue) => `${issue.path.join(".") || "root"}: ${issue.message}`
  );
  return { success: false, errors };
}
