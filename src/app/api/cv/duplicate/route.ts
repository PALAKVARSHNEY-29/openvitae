import { NextRequest, NextResponse } from "next/server";
import { cvRepository } from "@/server/cv-repository";

/**
 * POST /api/cv/duplicate
 *
 * Duplicates an existing CV document by { id: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = body?.id;

    if (!id || typeof id !== "string") {
      return NextResponse.json(
        { status: "error", message: "Missing required 'id' in request body." },
        { status: 400 }
      );
    }

    const duplicated = await cvRepository.duplicateCV(id);

    return NextResponse.json({
      status: "success",
      message: "CV duplicated successfully.",
      item: duplicated,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to duplicate CV document.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
