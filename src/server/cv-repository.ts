import { CVData, CVSchema, validateCV, ValidationResult } from "@/lib/cv-schema";
import initialData from "@/data/cv.json";
import { getDatabase } from "./db";

export interface CVListItem {
  id: string;
  title: string;
  template: "jakes" | "modern";
  updatedAt: string;
  createdAt: string;
  isDefault: boolean;
  candidateName: string;
  professionalHeadline: string;
}

export interface ICVRepository {
  /**
   * Retrieves a specific CV data object by ID (default: "default").
   */
  getCV(id?: string): Promise<CVData | null>;

  /**
   * Saves or updates a CV document in the repository.
   */
  saveCV(
    data: unknown,
    id?: string,
    title?: string,
    template?: "jakes" | "modern"
  ): Promise<{ data: CVData; updatedAt: string; title: string; template: string }>;

  /**
   * Creates a new CV document with a specified title and template.
   */
  createCV(
    title: string,
    template: "jakes" | "modern",
    seed?: Partial<CVData>
  ): Promise<{ id: string; title: string; template: "jakes" | "modern"; data: CVData }>;

  /**
   * Duplicates an existing CV document.
   */
  duplicateCV(id: string): Promise<CVListItem>;

  /**
   * Deletes a CV document by ID.
   */
  deleteCV(id: string): Promise<{ success: boolean; remainingCount: number }>;

  /**
   * Resets a CV document back to bundled synthetic seed data.
   */
  resetToSeed(id?: string): Promise<CVData>;

  /**
   * Seeds a new sample CV document from the bundled synthetic data.
   */
  seedSample(template?: "jakes" | "modern"): Promise<CVListItem>;

  /**
   * Lists available CV documents stored in the database with rich metadata.
   */
  listCVs(): Promise<CVListItem[]>;

  /**
   * Validates potential CV data against the formal schema.
   */
  validate(data: unknown): ValidationResult;
}

/**
 * SQLite-backed implementation of ICVRepository using better-sqlite3.
 * Supports persistent multi-document local storage, audit timestamps, and automated synthetic seed fallback.
 */
export class SqliteCVRepository implements ICVRepository {
  private readonly defaultSeed: CVData;

  constructor() {
    this.defaultSeed = CVSchema.parse(initialData);
    this.ensureDefaultSeeded();
  }

  /**
   * Seeds the database with the initial synthetic CV ONLY if the table is completely empty
   * and the system has NEVER been initialized before.
   * If a user intentionally deletes all resumes, this will NOT resurrect them.
   */
  private ensureDefaultSeeded(): void {
    try {
      const db = getDatabase();
      const metaRow = db.prepare("SELECT value FROM system_meta WHERE key = 'has_ever_seeded'").get() as { value: string } | undefined;
      if (metaRow?.value === "1") {
        return;
      }

      const countRow = db.prepare("SELECT COUNT(*) as count FROM cv_documents").get() as { count: number };
      if (countRow.count === 0) {
        db.prepare(
          `INSERT INTO cv_documents (id, title, template, data, is_default, created_at, updated_at)
           VALUES (?, ?, ?, ?, 1, datetime('now'), datetime('now'))`
        ).run("default", "Primary Resume", "modern", JSON.stringify(this.defaultSeed));
      }

      db.prepare(
        "INSERT INTO system_meta (key, value) VALUES ('has_ever_seeded', '1') ON CONFLICT(key) DO UPDATE SET value = '1'"
      ).run();
    } catch (err) {
      console.error("[SqliteCVRepository] Error seeding synthetic CV document:", err);
    }
  }

  async getCV(id: string = "default"): Promise<CVData | null> {
    try {
      const db = getDatabase();
      const row = db
        .prepare("SELECT data FROM cv_documents WHERE id = ?")
        .get(id) as { data: string } | undefined;

      if (!row || !row.data) {
        return null;
      }

      const parsed = JSON.parse(row.data);
      return CVSchema.parse(parsed);
    } catch (error) {
      console.warn(
        `[SqliteCVRepository] Read error for '${id}':`,
        error
      );
      return null;
    }
  }

  async saveCV(
    data: unknown,
    id: string = "default",
    title?: string,
    template?: "jakes" | "modern"
  ): Promise<{ data: CVData; updatedAt: string; title: string; template: string }> {
    const validated = CVSchema.parse(data);
    const db = getDatabase();
    const now = new Date().toISOString();

    // Determine template from explicit arg, or document presentation setting, or fallback
    const resolvedTemplate = template || validated.presentation.templateId || "modern";
    // Also align presentation.templateId
    validated.presentation.templateId = resolvedTemplate;

    // Fetch existing title if not provided
    let docTitle = title;
    if (!docTitle) {
      const existing = db.prepare("SELECT title FROM cv_documents WHERE id = ?").get(id) as { title: string } | undefined;
      docTitle = existing?.title || (id === "default" ? "Primary Resume" : "Untitled Resume");
    }

    const stmt = db.prepare(`
      INSERT INTO cv_documents (id, title, template, data, is_default, updated_at)
      VALUES (?, ?, ?, ?, 0, datetime('now'))
      ON CONFLICT(id) DO UPDATE SET
        title = excluded.title,
        template = excluded.template,
        data = excluded.data,
        updated_at = datetime('now')
    `);

    stmt.run(id, docTitle, resolvedTemplate, JSON.stringify(validated));

    return {
      data: validated,
      updatedAt: now,
      title: docTitle,
      template: resolvedTemplate,
    };
  }

  async createCV(
    title: string,
    template: "jakes" | "modern" = "modern",
    seed?: Partial<CVData>
  ): Promise<{ id: string; title: string; template: "jakes" | "modern"; data: CVData }> {
    const db = getDatabase();
    const id = `cv-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const newDocData: CVData = structuredClone(this.defaultSeed);

    newDocData.presentation.templateId = template;
    if (seed) {
      Object.assign(newDocData, seed);
    }

    const docTitle = title.trim() || (template === "jakes" ? "Classic ATS Resume" : "Modern Sidebar CV");

    db.prepare(`
      INSERT INTO cv_documents (id, title, template, data, is_default, created_at, updated_at)
      VALUES (?, ?, ?, ?, 0, datetime('now'), datetime('now'))
    `).run(id, docTitle, template, JSON.stringify(newDocData));

    return {
      id,
      title: docTitle,
      template,
      data: newDocData,
    };
  }

  async duplicateCV(id: string): Promise<CVListItem> {
    const db = getDatabase();
    const row = db
      .prepare("SELECT title, template, data FROM cv_documents WHERE id = ?")
      .get(id) as { title: string; template: string; data: string } | undefined;

    if (!row) {
      throw new Error(`Cannot duplicate: CV '${id}' not found`);
    }

    const newId = `cv-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const newTitle = `Copy of ${row.title}`;
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO cv_documents (id, title, template, data, is_default, created_at, updated_at)
      VALUES (?, ?, ?, ?, 0, datetime('now'), datetime('now'))
    `).run(newId, newTitle, row.template, row.data);

    let candidateName = "Jordan Taylor";
    let professionalHeadline = "";
    try {
      const parsed = JSON.parse(row.data);
      candidateName = parsed.profile?.fullName || candidateName;
      professionalHeadline = parsed.profile?.professionalHeadline || "";
    } catch {
      // fallback
    }

    return {
      id: newId,
      title: newTitle,
      template: (row.template === "jakes" ? "jakes" : "modern"),
      updatedAt: now,
      createdAt: now,
      isDefault: false,
      candidateName,
      professionalHeadline,
    };
  }

  async deleteCV(id: string): Promise<{ success: boolean; remainingCount: number }> {
    const db = getDatabase();
    db.prepare("DELETE FROM cv_documents WHERE id = ?").run(id);

    const countRow = db.prepare("SELECT COUNT(*) as count FROM cv_documents").get() as { count: number };

    return {
      success: true,
      remainingCount: countRow.count,
    };
  }

  async seedSample(template: "jakes" | "modern" = "modern"): Promise<CVListItem> {
    const db = getDatabase();
    const id = `cv-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const title = template === "jakes" ? "Classic ATS Resume (Sample)" : "Modern Sidebar CV (Sample)";
    const sampleData = structuredClone(this.defaultSeed);
    sampleData.presentation.templateId = template;

    db.prepare(
      `INSERT INTO cv_documents (id, title, template, data, is_default, created_at, updated_at)
       VALUES (?, ?, ?, ?, 0, datetime('now'), datetime('now'))`
    ).run(id, title, template, JSON.stringify(sampleData));

    const now = new Date().toISOString();
    return {
      id,
      title,
      template,
      updatedAt: now,
      createdAt: now,
      isDefault: false,
      candidateName: sampleData.profile.fullName,
      professionalHeadline: sampleData.profile.professionalHeadline || "",
    };
  }

  async resetToSeed(id: string = "default"): Promise<CVData> {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO cv_documents (id, title, template, data, is_default, updated_at)
      VALUES (?, ?, 'modern', ?, 0, datetime('now'))
      ON CONFLICT(id) DO UPDATE SET
        data = excluded.data,
        template = 'modern',
        updated_at = datetime('now')
    `);

    stmt.run(id, "Primary Resume", JSON.stringify(this.defaultSeed));
    return structuredClone(this.defaultSeed);
  }

  async listCVs(): Promise<CVListItem[]> {
    try {
      const db = getDatabase();
      this.ensureDefaultSeeded();

      const rows = db
        .prepare(
          "SELECT id, title, template, data, updated_at as updatedAt, created_at as createdAt, is_default as isDefault FROM cv_documents ORDER BY updated_at DESC"
        )
        .all() as Array<{
          id: string;
          title: string;
          template: string;
          data: string;
          updatedAt: string;
          createdAt: string;
          isDefault: number;
        }>;

      return rows.map((r) => {
        let candidateName = "Candidate";
        let professionalHeadline = "";
        try {
          const parsed = JSON.parse(r.data);
          candidateName = parsed.profile?.fullName || candidateName;
          professionalHeadline = parsed.profile?.professionalHeadline || "";
        } catch {
          // ignore
        }

        return {
          id: r.id,
          title: r.title,
          template: r.template === "jakes" ? "jakes" : "modern",
          updatedAt: r.updatedAt,
          createdAt: r.createdAt,
          isDefault: Boolean(r.isDefault),
          candidateName,
          professionalHeadline,
        };
      });
    } catch (e) {
      console.error("[SqliteCVRepository] listCVs error:", e);
      return [];
    }
  }

  validate(data: unknown): ValidationResult {
    return validateCV(data);
  }
}

// Export singleton instance for server components and API routes
export const cvRepository: ICVRepository = new SqliteCVRepository();
