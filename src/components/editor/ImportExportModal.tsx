"use client";

import React, { useState } from "react";
import { CVData, validateCV } from "@/lib/cv-schema";
import { Upload, Download, AlertCircle, CheckCircle2, X } from "lucide-react";

interface ImportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentData: CVData;
  onImport: (data: CVData) => void;
}

export const ImportExportModal: React.FC<ImportExportModalProps> = ({
  isOpen,
  onClose,
  currentData,
  onImport,
}) => {
  const [jsonText, setJsonText] = useState("");
  const [errorList, setErrorList] = useState<string[]>([]);
  const [validationSuccess, setValidationSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    const fileName = (currentData.profile.fullName.trim() || "candidate")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    downloadAnchor.setAttribute("download", `cv-${fileName}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setJsonText(content);
      validateJsonString(content);
    };
    reader.readAsText(file);
  };

  const validateJsonString = (rawText: string) => {
    setErrorList([]);
    setValidationSuccess(false);

    try {
      const parsed = JSON.parse(rawText);
      const validation = validateCV(parsed);
      if (validation.success) {
        setValidationSuccess(true);
        return validation.data;
      } else {
        setErrorList(validation.errors);
        return null;
      }
    } catch (err) {
      setErrorList([`Syntax Error: ${err instanceof Error ? err.message : "Invalid JSON syntax"}`]);
      return null;
    }
  };

  const handleApply = () => {
    const validated = validateJsonString(jsonText);
    if (validated) {
      onImport(validated);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 no-print">
      <div className="bg-white rounded-lg shadow-xl max-w-xl w-full flex flex-col max-h-[90vh] border border-stone-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200">
          <div>
            <h3 className="font-semibold text-stone-900 text-base">Import & Export CV Data</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Sync your CV data between files and the browser editor.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 p-1 rounded-md"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 overflow-y-auto text-xs">
          {/* Export Box */}
          <div className="p-3.5 bg-stone-50 rounded-md border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="font-medium text-stone-900 text-xs">Export Current CV Data</div>
              <p className="text-[11px] text-stone-500 mt-0.5">
                Download your current changes as a clean <code className="bg-stone-200 px-1 py-0.5 rounded">.json</code> file.
              </p>
              <p className="text-[10px] text-amber-700 mt-1">
                Notice: Browser downloads save a copy to your computer. They do not write directly to <code className="font-mono">src/data/cv.json</code> on disk.
              </p>
            </div>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium shrink-0 transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download JSON
            </button>
          </div>

          {/* Import Box */}
          <div className="space-y-2 pt-2">
            <div className="font-medium text-stone-900 text-xs">Import JSON File or Paste Content</div>
            <p className="text-[11px] text-stone-500">
              Select a valid CV JSON file from your machine or paste raw JSON below.
            </p>

            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 hover:border-stone-400 bg-white text-stone-700 rounded text-xs cursor-pointer font-medium transition">
                <Upload className="w-3.5 h-3.5 text-stone-500" />
                Select File (.json)
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              {jsonText && (
                <button
                  onClick={() => {
                    setJsonText("");
                    setErrorList([]);
                    setValidationSuccess(false);
                  }}
                  className="text-stone-500 hover:text-stone-800 text-xs underline"
                >
                  Clear
                </button>
              )}
            </div>

            <textarea
              value={jsonText}
              onChange={(e) => {
                setJsonText(e.target.value);
                if (e.target.value.trim()) {
                  validateJsonString(e.target.value);
                } else {
                  setErrorList([]);
                  setValidationSuccess(false);
                }
              }}
              rows={6}
              placeholder="Or paste JSON content here..."
              className="w-full font-mono text-[11px] p-2.5 border border-stone-300 rounded focus:outline-none focus:ring-1 focus:ring-stone-600 bg-stone-50/50"
            />

            {/* Validation Feedback */}
            {validationSuccess && (
              <div className="flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>JSON is valid and matches the CV schema. Ready to apply!</span>
              </div>
            )}

            {errorList.length > 0 && (
              <div className="text-red-800 bg-red-50 border border-red-200 p-2.5 rounded text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-red-900">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Validation Errors:</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] max-h-28 overflow-y-auto">
                  {errorList.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3 border-t border-stone-200 bg-stone-50/70">
          <button
            onClick={onClose}
            className="px-3 py-1.5 border border-stone-300 text-stone-700 hover:bg-stone-100 rounded text-xs font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={!validationSuccess}
            className={`px-4 py-1.5 rounded text-xs font-medium text-white transition ${
              validationSuccess
                ? "bg-emerald-700 hover:bg-emerald-800 cursor-pointer"
                : "bg-stone-300 cursor-not-allowed"
            }`}
          >
            Apply Imported Data
          </button>
        </div>
      </div>
    </div>
  );
};

