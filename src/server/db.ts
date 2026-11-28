import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

let dbInstance: Database.Database | null = null;

/**
 * Resolves the SQLite database file path.
 * Stored in <project_root>/data/cv.db by default, or via DATABASE_PATH env var.
 */
export function getDatabasePath(): string {
  if (process.env.DATABASE_PATH) {
    return path.resolve(process.env.DATABASE_PATH);
  }
  return path.join(process.cwd(), "data", "cv.db");
}

/**
 * Returns a singleton connection to the SQLite database.
 * Automatically ensures the data directory and tables exist.
 */
export function getDatabase(): Database.Database {
  if (dbInstance) {
    return dbInstance;
  }

  const dbPath = getDatabasePath();
  const dir = path.dirname(dbPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new Database(dbPath);

  // Enable WAL mode for high-performance concurrent reads & safe writes
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  // Create core cv_documents table with audit timestamps and template identifier
  db.exec(`
    CREATE TABLE IF NOT EXISTS cv_documents (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL DEFAULT 'Primary CV',
      template TEXT NOT NULL DEFAULT 'modern',
      data TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS system_meta (
      key TEXT PRIMARY KEY,
      value TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_cv_documents_updated ON cv_documents(updated_at DESC);
  `);

  // Migration guard: ensure 'template' column exists on older schemas
  try {
    db.exec("ALTER TABLE cv_documents ADD COLUMN template TEXT NOT NULL DEFAULT 'modern'");
  } catch {
    // Column already exists
  }

  dbInstance = db;
  return dbInstance;
}

/**
 * Closes the database connection (useful during tests or graceful shutdown).
 */
export function closeDatabase(): void {
  if (dbInstance) {
    try {
      dbInstance.close();
    } catch {
      // Ignore if already closed
    }
    dbInstance = null;
  }
}
