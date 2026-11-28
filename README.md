# OpenVitae

OpenVitae is a full-stack resume builder that separates your career data from visual styling. Switch seamlessly between an ATS-friendly single-column LaTeX layout and a customizable two-column editorial sidebar with live A4 preview, persistent local SQLite storage, and browser-native PDF export.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-61dafb?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-WAL_Mode-003b57?style=flat-square&logo=sqlite)](https://github.com/WiseLibs/better-sqlite3)
[![Zod](https://img.shields.io/badge/Zod-4.6.7-3068b7?style=flat-square&logo=zod)](https://zod.dev/)

---

<!--
## Preview

| Dashboard | Classic ATS Template | Modern Sidebar Template |
| :---: | :---: | :---: |
| ![Dashboard](docs/dashboard.png) | ![Classic ATS Template](docs/editor-jakes.png) | ![Modern Sidebar Template](docs/editor-modern.png) |
-->

## Key Features

- **Document Management Dashboard**: Full CRUD lifecycle for multiple resumes. Create, edit, single-click duplicate, or delete documents with confirmation. Supports clean empty states (0 resumes) and one-click sample resume seeding.
- **Dual Template Renderers**: Instantly switch any resume between **Classic Jake's ATS Resume** and **Modern Editorial Sidebar** without re-entering data (see [Template Comparison](#template-comparison) below).
- **Real-Time Design Studio (Presentation Tab)**:
  - Native color pickers for canvas background, sidebar background, header banner, accent lines, and headings.
  - 1-click smart color inversion that swaps primary and secondary colors while maintaining readable text contrast.
  - Instant font switching across sans-serif, serif, and monospace families.
  - Candidate photo support via local file upload (client-side base64 `FileReader`) or remote URL, collapsing cleanly with zero whitespace when disabled.
- **Demographic & Privacy Controls (Privacy Tab)**:
  - Optional fields for Date of Birth, Age, Gender, and Religion—hidden by default and individually toggleable when required for specific regional or institutional applications.
- **JSON Import & Export**:
  - Export resumes as formatted JSON (`cv-<name>.json`).
  - Import via file upload or raw JSON paste with immediate Zod schema validation and error feedback before applying changes.
- **A4 Browser Print Pipeline**:
  - CSS `@page` rules (`size: A4 portrait; margin-top: 10mm; margin-bottom: 10mm;`) paired with `break-after: avoid` on headings and `break-inside: avoid` on entry blocks to prevent awkward page-break splits.
  - **PDF Export Tip**: In the browser print dialog (`Ctrl+P` / `Cmd+P`), set **Paper Size** to `A4`, enable **Background graphics** (to preserve colored sidebars and banners), and disable **Headers and footers**.

---

## Template Comparison

| Capability | Classic Jake's Resume | Modern Editorial Sidebar |
| :--- | :--- | :--- |
| **Layout Structure** | 1-Column sequential stack | 2-Column asymmetric grid |
| **Primary Target** | Technical roles, software engineering, ATS screening | Design, product, executive, and portfolio presentation |
| **Sidebar Position** | N/A | Left or Right (configurable) |
| **Sidebar Width** | Full width | 20% to 40% (interactive slider) |
| **Top Header Banner** | N/A | Optional (height slider: 4rem to 16rem) |
| **Candidate Photo** | Omitted by default | Supported (upload or URL, toggleable) |
| **Section Dividers** | Solid horizontal rules | Accent rules, chips, and colored containers |
| **Default Typography** | Serif | Sans-serif |

---

## Architecture & Data Flow

```mermaid
flowchart TD
    subgraph Client["Browser Client (React 19 / Next.js Client Components)"]
        Dashboard["Dashboard View (/)"]
        Editor["CVBuilderApp (/editor/[id])"]
        EditorHeader["EditorHeader (Title, Zoom, Save, Print)"]
        EditorTabs["Editor Tabs (Profile, Edu, Skills, Design, Privacy)"]
        CVDocument["CVDocument (JakesLayout / EditorialTwoColLayout)"]
        PrintEngine["Browser Native Print (window.print)"]
    end

    subgraph Server["Server Runtime (Next.js App Router / Node.js)"]
        APIRouteCV["/api/cv (GET, POST, DELETE)"]
        APIRouteDup["/api/cv/duplicate (POST)"]
        Repo["SqliteCVRepository (Singleton)"]
        Validator["Zod Schema Validator (CVSchema)"]
    end

    subgraph Database["Persistence Layer (SQLite)"]
        DB["data/cv.db (WAL Mode)"]
        TblDocs["cv_documents table"]
        TblMeta["system_meta table"]
        IdxDocs["idx_cv_documents_updated index"]
    end

    Dashboard -->|"GET /api/cv"| APIRouteCV
    Dashboard -->|"POST /api/cv (create)"| APIRouteCV
    Dashboard -->|"POST /api/cv (seed_sample)"| APIRouteCV
    Dashboard -->|"DELETE /api/cv?id=id"| APIRouteCV
    Dashboard -->|"POST /api/cv/duplicate"| APIRouteDup

    Editor --> EditorHeader
    Editor --> EditorTabs
    Editor --> CVDocument
    EditorHeader -->|"POST /api/cv (save)"| APIRouteCV
    EditorHeader -->|"window.print()"| PrintEngine

    APIRouteCV --> Validator
    APIRouteCV --> Repo
    APIRouteDup --> Repo

    Repo --> DB
    DB --> TblDocs
    DB --> TblMeta
    DB --> IdxDocs
```

### SQLite Schema & Configuration

Database initialization is managed in `src/server/db.ts`:
- **PRAGMAs**: `journal_mode = WAL` (Write-Ahead Logging) and `foreign_keys = ON`.
- **`cv_documents` table**:
  - `id` (`TEXT PRIMARY KEY`): Unique document identifier.
  - `title` (`TEXT NOT NULL DEFAULT 'Primary CV'`): User-editable document label.
  - `template` (`TEXT NOT NULL DEFAULT 'modern'`): Active template renderer (`'jakes'` or `'modern'`).
  - `data` (`TEXT NOT NULL`): Serialized JSON validated against `CVSchema`.
  - `is_default` (`INTEGER NOT NULL DEFAULT 0`): Default document flag.
  - `created_at` (`TEXT NOT NULL DEFAULT (datetime('now'))`): Creation timestamp.
  - `updated_at` (`TEXT NOT NULL DEFAULT (datetime('now'))`): Last-modified timestamp.
- **`system_meta` table**:
  - `key` (`TEXT PRIMARY KEY`): State identifier (e.g. `has_ever_seeded`).
  - `value` (`TEXT`): State value. Prevents automatic re-seeding after a user intentionally deletes all documents.
- **Index**: `idx_cv_documents_updated` on `cv_documents(updated_at DESC)` for ordered dashboard listing.

---

## Local Setup

### Prerequisites

- **Node.js**: `v20.0.0` or higher
- **npm**: `v10.0.0` or higher (or compatible `pnpm` / `yarn`)

### Installation & Execution

1. **Clone the repository**:
   ```bash
   git clone [https://github.com/PALAKVARSHNEY-29/openvitae.git](https://github.com/PALAKVARSHNEY-29/openvitae.git)
   cd openvitae
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run linter**:
   ```bash
   npm run lint
   ```

5. **Build and run for production**:
   ```bash
   npm run build
   npm run start
   ```

### Environment Variables

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `DATABASE_PATH` | No | `<project-root>/data/cv.db` | Absolute or relative path to the SQLite database file. Useful for mounted persistent volumes in production. |

---

## API Reference

All API routes are served under `/api/cv`:

### 1. Document Queries & Mutations (`/api/cv`)

| Method | Endpoint | Query / Body Payload | Response | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/cv` | None | `{ status: "success", items: CVListItem[] }` | Returns a summary list of all stored CV documents. |
| `GET` | `/api/cv?id=<id>` | `id` (query param) | `{ status: "success", id: string, data: CVData }` | Returns the full document data for `<id>`. Returns `404` if not found. |
| `POST` | `/api/cv` | `{ action: "create", title?: string, template?: "jakes" \| "modern" }` | `{ status: "success", id, title, template, data }` | Creates a new CV document with default starter content. |
| `POST` | `/api/cv` | `{ action: "seed_sample", template?: "jakes" \| "modern" }` | `{ status: "success", item: CVListItem }` | Loads a new sample resume from bundled synthetic seed data. |
| `POST` | `/api/cv` | `{ id?: string, title?: string, template?: string, data: CVData }` | `{ status: "success", id, title, template, updatedAt, data }` | Validates with `CVSchema` and updates the existing document. |
| `DELETE` | `/api/cv?id=<id>` | `id` (query param) | `{ status: "success", id, remainingCount: number }` | Deletes the document. If `id="reset"`, resets the default document to seed data. |

### 2. Document Duplication (`/api/cv/duplicate`)

| Method | Endpoint | Body Payload | Response | Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/cv/duplicate` | `{ id: string }` | `{ status: "success", item: CVListItem }` | Clones the target document with a new ID and a `"Copy of ..."` title. |

---

## Project Structure

```text
openvitae/
├── data/                       # Local SQLite database (gitignored; created at runtime)
│   └── cv.db                   # SQLite database file
├── docs/                       # Documentation assets and screenshots
├── public/                     # Static icons and assets
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/
│   │   │   └── cv/
│   │   │       ├── duplicate/
│   │   │       │   └── route.ts# POST: Document duplication endpoint
│   │   │       └── route.ts    # GET, POST, DELETE: Core document endpoints
│   │   ├── editor/
│   │   │   └── [id]/
│   │   │       └── page.tsx    # Dynamic editor page route
│   │   ├── globals.css         # Tailwind imports and @page / @media print rules
│   │   ├── layout.tsx          # Root layout and metadata
│   │   └── page.tsx            # Dashboard page route
│   ├── components/
│   │   ├── cv/                 # Resume layout renderers and section components
│   │   │   ├── CVDocument.tsx  # Template router (Jake's vs Modern Sidebar)
│   │   │   ├── JakesLayout.tsx # Classic ATS single-column layout
│   │   │   └── EditorialTwoColLayout.tsx # Modern two-column sidebar layout
│   │   ├── dashboard/          # Dashboard components
│   │   │   └── DashboardView.tsx # Resume cards, empty state, and creation modal
│   │   └── editor/             # Editor application, topbar, modals, and tab forms
│   │       ├── CVBuilderApp.tsx# Main twin-pane editor coordinator
│   │       ├── EditorHeader.tsx# Top navigation, title editor, zoom, print triggers
│   │       ├── ImportExportModal.tsx # JSON import/export modal with live schema validation
│   │       └── tabs/           # Categorized editor panels (Presentation, Profile, etc.)
│   ├── data/
│   │   └── cv.json             # Bundled synthetic seed profile (Jordan Taylor)
│   ├── lib/
│   │   ├── cv-schema.ts        # Zod validation schemas and TypeScript types
│   │   └── cv-utils.ts         # Formatting utilities, theme palettes, and URL helpers
│   └── server/
│       ├── cv-repository.ts    # SqliteCVRepository implementation
│       └── db.ts               # SQLite singleton connection and schema initialization
├── next.config.ts              # Next.js configuration (serverExternalPackages)
├── package.json
├── README.md
└── tsconfig.json
```

---

## Deployment Notes

OpenVitae stores resume documents in an embedded **SQLite** database via `better-sqlite3`. Because SQLite writes directly to the local filesystem:

- **Persistent Filesystem Required**: Your hosting provider must offer persistent disk storage mounted to the database directory (configured via `DATABASE_PATH`).
- **Ephemeral Hosting Warning**: Serverless or ephemeral platforms (such as standard Vercel deployments or free Render web services without persistent disks) will wipe stored resumes on restart, redeploy, or inactivity spin-down.
- **Recommended Deployment Targets**:
  - **Railway**: Deploy with Node.js, attach a persistent volume at `/app/data`, and set `DATABASE_PATH=/app/data/cv.db`.
  - **Fly.io**: Mount a persistent volume in `fly.toml` (`source: cv_data`, `destination: /data`) and point `DATABASE_PATH` to `/data/cv.db`.
  - **Self-Hosted VPS / VM**: Run directly via Node.js (`PM2` or `systemd`) with a local data directory.

---

## License

Copyright © 2026 PALAKVARSHNEY-29. All rights reserved.

This project is proprietary and is not licensed for reuse, modification, or redistribution without prior written permission.