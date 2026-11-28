import { NextRequest, NextResponse } from "next/server";
import { cvRepository } from "@/server/cv-repository";
import { CVSchema } from "@/lib/cv-schema";

/**
 * GET /api/cv
 *
 * If ?id=<id> is provided: retrieves that specific CV document.
 * If no id is provided: retrieves the list of all CV documents for the dashboard.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      const data = await cvRepository.getCV(id);
      if (!data) {
        return NextResponse.json(
          { status: "error", message: `CV document '${id}' not found.` },
          { status: 404 }
        );
      }
      return NextResponse.json({
        status: "success",
        id,
        data,
      });
    }

    // List all CVs for dashboard
    const items = await cvRepository.listCVs();
    return NextResponse.json({
      status: "success",
      items,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to load CV data from repository.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/cv
 *
 * Handles both document creation and updates.
 * - Create: { action: "create", title: string, template: "jakes" | "modern" }
 * - Update: { data: CVData, id?: string, title?: string, template?: "jakes" | "modern" }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          status: "error",
          message: "Invalid request payload. Expected JSON object.",
        },
        { status: 400 }
      );
    }

    // Action: Create new CV
    if (body.action === "create") {
      const title = typeof body.title === "string" ? body.title : "New Resume";
      const template = body.template === "jakes" ? "jakes" : "modern";
      const created = await cvRepository.createCV(title, template);

      return NextResponse.json({
        status: "success",
        message: "New CV document created successfully.",
        ...created,
      });
    }

    // Action: Seed sample template resume
    if (body.action === "seed_sample") {
      const template = body.template === "jakes" ? "jakes" : "modern";
      const sample = await cvRepository.seedSample(template);

      return NextResponse.json({
        status: "success",
        message: "Sample synthetic CV document loaded successfully.",
        item: sample,
      });
    }

    // Action: Save / update existing CV
    const cvDataPayload = body.data !== undefined ? body.data : body;
    const parseResult = CVSchema.safeParse(cvDataPayload);

    if (!parseResult.success) {
      return NextResponse.json(
        {
          status: "error",
          message: "CV schema validation failed.",
          errors: parseResult.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
            code: issue.code,
          })),
        },
        { status: 400 }
      );
    }

    const id = typeof body.id === "string" && body.id.trim() ? body.id.trim() : "default";
    const title = typeof body.title === "string" && body.title.trim() ? body.title.trim() : undefined;
    const template = body.template === "jakes" || body.template === "modern" ? body.template : undefined;

    const saved = await cvRepository.saveCV(parseResult.data, id, title, template);

    return NextResponse.json({
      status: "success",
      message: "CV document saved successfully to SQLite database.",
      id,
      title: saved.title,
      template: saved.template,
      updatedAt: saved.updatedAt,
      data: saved.data,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to persist CV document to database.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/cv
 *
 * Deletes the specified CV document by ?id=<id>.
 * If id="reset", resets the default document back to synthetic seed data.
 */
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { status: "error", message: "Missing required 'id' parameter." },
        { status: 400 }
      );
    }

    if (id === "reset" || id === "default-reset") {
      const resetData = await cvRepository.resetToSeed("default");
      return NextResponse.json({
        status: "success",
        message: "CV document successfully reset to synthetic seed data.",
        id: "default",
        data: resetData,
      });
    }

    const result = await cvRepository.deleteCV(id);

    return NextResponse.json({
      status: "success",
      message: `CV document '${id}' deleted successfully.`,
      id,
      remainingCount: result.remainingCount,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to delete CV document.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
