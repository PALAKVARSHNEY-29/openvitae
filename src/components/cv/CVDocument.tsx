"use client";

import React, { useRef, useEffect, useState } from "react";
import { CVData } from "@/lib/cv-schema";
import { EditorialTwoColLayout } from "./EditorialTwoColLayout";
import { JakesLayout } from "./JakesLayout";
import { THEME_CONFIGS } from "@/lib/cv-utils";

interface CVDocumentProps {
  data: CVData;
}

export const CVDocument: React.FC<CVDocumentProps> = ({ data }) => {
  const theme = THEME_CONFIGS[data.presentation.theme] || THEME_CONFIGS.taupe;
  const docRef = useRef<HTMLDivElement>(null);
  const [estimatedPages, setEstimatedPages] = useState<number>(1);

  // Dynamically estimate A4 pages based on rendered height (~1122px per A4 sheet at 96 DPI)
  useEffect(() => {
    if (!docRef.current) return;
    const observer = new ResizeObserver(() => {
      if (docRef.current) {
        const height = docRef.current.scrollHeight;
        const pages = Math.max(1, Math.ceil(height / 1120));
        setEstimatedPages(pages);
      }
    });

    observer.observe(docRef.current);
    return () => observer.disconnect();
  }, [data]);

  const templateId = data.presentation.templateId || (data.presentation.layout === "classic-single" ? "jakes" : "modern");

  return (
    <div className="flex flex-col items-center">
      {/* Estimated Page Count Indicator (Hidden in print) */}
      <div className="mb-3 px-3 py-1 bg-stone-200/90 rounded-full text-[11px] text-stone-700 font-medium flex items-center gap-2 print:hidden shadow-2xs">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: templateId === "jakes" ? "#111827" : theme.accent }}
        />
        <span>
          A4 Document • {templateId === "jakes" ? "Classic Jake's Resume" : "Modern Sidebar"} • Estimated {estimatedPages} Page{estimatedPages > 1 ? "s" : ""}
        </span>
      </div>

      {/* Main A4 Document Sheet */}
      <article
        id="cv-printable-area"
        ref={docRef}
        className="cv-page-sheet relative bg-white text-stone-900 transition-colors duration-150 print:p-0 print:m-0 print:border-none print:shadow-none overflow-hidden print:overflow-visible print:w-[210mm]"
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: 0,
          boxSizing: "border-box",
        }}
      >
        {templateId === "jakes" ? (
          <JakesLayout data={data} />
        ) : (
          <EditorialTwoColLayout data={data} />
        )}
      </article>
    </div>
  );
};
