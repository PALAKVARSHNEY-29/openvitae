import { EducationItem } from "./cv-schema";

export function isValidUrl(url: string | undefined | null): boolean {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (trimmed === "" || trimmed === "#") return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeUrl(url: string | undefined | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (trimmed.startsWith("github.com/") || trimmed.startsWith("linkedin.com/") || trimmed.includes(".")) {
    return `https://${trimmed}`;
  }
  return "";
}

export function formatUrlDisplay(url: string | undefined | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  return trimmed
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}

export function generateId(prefix = "id"): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Checks whether an education record has sufficient factual content to display.
 */
export function isEducationItemPopulated(edu: EducationItem): boolean {
  if (edu.includeInCv === false) return false;

  if (edu.type === "undergraduate") {
    return Boolean(edu.institution?.trim() || edu.qualification?.trim());
  }

  if (edu.type === "senior_secondary") {
    return Boolean(
      edu.schoolName?.trim() ||
      edu.board?.trim() ||
      edu.passingYear?.trim() ||
      edu.result?.trim() ||
      edu.stream?.trim()
    );
  }

  if (edu.type === "secondary") {
    return Boolean(
      edu.schoolName?.trim() ||
      edu.board?.trim() ||
      edu.passingYear?.trim() ||
      edu.result?.trim()
    );
  }

  if (edu.type === "general") {
    return Boolean(edu.institution?.trim() || edu.qualification?.trim());
  }

  return false;
}

export interface ThemeColors {
  id: string;
  name: string;
  primary: string;
  accent: string;
  accentMuted: string;
  sidebarBg: string;
  sidebarBorder: string;
  headerBg: string;
  headerRule: string;
  tagBg: string;
  tagText: string;
}

export const THEME_CONFIGS: Record<string, ThemeColors> = {
  // 1. Exact theme from the user's uploaded reference image (Emily Dawson):
  // Warm taupe / cafe-au-lait sidebar (#c4b5a0), soft cream header (#e8e0d5), crisp white main, solid black text & rules
  taupe: {
    id: "taupe",
    name: "Editorial Taupe & Cream (Reference Style)",
    primary: "#141414", // solid deep black
    accent: "#111111", // crisp dark dividing rules
    accentMuted: "#4a453e",
    sidebarBg: "#c4b5a0", // warm cafe-au-lait / taupe from reference image
    sidebarBorder: "#b3a38d",
    headerBg: "#e8e0d5", // soft warm cream header banner from reference image
    headerRule: "#141414",
    tagBg: "#ede6dc",
    tagText: "#222222",
  },
  olive: {
    id: "olive",
    name: "Subdued Olive Moss",
    primary: "#1c211e",
    accent: "#384c3b",
    accentMuted: "#5a6e5d",
    sidebarBg: "#c5beaf", // warm sage-taupe
    sidebarBorder: "#b5ad9e",
    headerBg: "#e7e4dc",
    headerRule: "#384c3b",
    tagBg: "#edf1ee",
    tagText: "#2d3c30",
  },
  bronze: {
    id: "bronze",
    name: "Warm Terracotta Bronze",
    primary: "#211d19",
    accent: "#745237",
    accentMuted: "#8e6c51",
    sidebarBg: "#caa892", // warm terracotta taupe
    sidebarBorder: "#ba9882",
    headerBg: "#ebe0d8",
    headerRule: "#745237",
    tagBg: "#f2ece4",
    tagText: "#4f3b26",
  },
  "navy-slate": {
    id: "navy-slate",
    name: "Oxford Navy & Ice Slate",
    primary: "#151b24",
    accent: "#1b2d4f",
    accentMuted: "#3b4f73",
    sidebarBg: "#b5c4d4", // soft slate blue
    sidebarBorder: "#a2b4c7",
    headerBg: "#e2eaf3",
    headerRule: "#1b2d4f",
    tagBg: "#e8eff7",
    tagText: "#243242",
  },
  charcoal: {
    id: "charcoal",
    name: "Monochrome Studio",
    primary: "#19191a",
    accent: "#2c2c2e",
    accentMuted: "#48484a",
    sidebarBg: "#c9c8c5", // neutral studio gray
    sidebarBorder: "#b8b7b3",
    headerBg: "#e8e7e4",
    headerRule: "#2c2c2e",
    tagBg: "#ececee",
    tagText: "#2c2c2e",
  },
};
