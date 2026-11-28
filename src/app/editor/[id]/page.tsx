import { cvRepository } from "@/server/cv-repository";
import { CVBuilderApp } from "@/components/editor/CVBuilderApp";
import { notFound } from "next/navigation";
import { getDatabase } from "@/server/db";

interface EditorPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditorPage({ params }: EditorPageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);

  const cvData = await cvRepository.getCV(decodedId);

  if (!cvData) {
    notFound();
  }

  // Fetch document title from database
  let title = "Primary Resume";
  try {
    const db = getDatabase();
    const row = db.prepare("SELECT title FROM cv_documents WHERE id = ?").get(decodedId) as { title: string } | undefined;
    if (row?.title) {
      title = row.title;
    }
  } catch {
    // fallback
  }

  return <CVBuilderApp initialData={cvData} cvId={decodedId} initialTitle={title} />;
}
