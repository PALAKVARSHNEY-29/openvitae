"use client";

import React from "react";
import { CertificationRecord } from "@/lib/cv-schema";
import { Plus, Trash2 } from "lucide-react";
import { generateId } from "@/lib/cv-utils";

interface CertificationsTabProps {
  certifications: CertificationRecord[];
  onChange: (updated: CertificationRecord[]) => void;
}

export const CertificationsTab: React.FC<CertificationsTabProps> = ({
  certifications,
  onChange,
}) => {
  const addCertification = () => {
    const newCert: CertificationRecord = {
      id: generateId("cert"),
      title: "New Certification / Credential",
      type: "certificate",
      issuer: "",
      date: "",
      description: "",
      verificationUrl: "",
    };
    onChange([...certifications, newCert]);
  };

  const updateCert = (index: number, updated: Partial<CertificationRecord>) => {
    const list = [...certifications];
    list[index] = { ...list[index], ...updated };
    onChange(list);
  };

  const removeCert = (index: number) => {
    onChange(certifications.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-stone-900 text-sm">Certifications & Competitions</h4>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Formal credentials and coding competition participation records.
          </p>
        </div>
        <button
          type="button"
          onClick={addCertification}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-medium"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Entry
        </button>
      </div>

      <div className="space-y-3">
        {certifications.map((cert, index) => (
          <div
            key={cert.id}
            className="p-3 bg-white rounded-lg border border-stone-200 space-y-2.5"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2">
              <span className="font-semibold text-stone-900">{cert.title || "Untitled Entry"}</span>
              <button
                type="button"
                onClick={() => removeCert(index)}
                className="text-stone-400 hover:text-red-600 p-1 rounded"
                title="Delete credential"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Title / Event Name
                </label>
                <input
                  type="text"
                  value={cert.title}
                  onChange={(e) => updateCert(index, { title: e.target.value })}
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Credential Type
                </label>
                <select
                  value={cert.type}
                  onChange={(e) => updateCert(index, { type: e.target.value as "certificate" | "competition" | "license" })}
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs bg-white focus:ring-1 focus:ring-stone-700 focus:outline-none"
                >
                  <option value="certificate">Formal Certificate (e.g. AWS Solutions Architect)</option>
                  <option value="competition">Competition Participation (e.g. Global Hackathon)</option>
                  <option value="license">License / Professional Accreditation</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Issuing Body / Organizer
                </label>
                <input
                  type="text"
                  value={cert.issuer || ""}
                  onChange={(e) => updateCert(index, { issuer: e.target.value })}
                  placeholder="e.g. Amazon Web Services / IEEE"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Date / Period
                </label>
                <input
                  type="text"
                  value={cert.date || ""}
                  onChange={(e) => updateCert(index, { date: e.target.value })}
                  placeholder="e.g. April 2025"
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Verification / Proof URL (Optional)
                </label>
                <input
                  type="url"
                  value={cert.verificationUrl || ""}
                  onChange={(e) => updateCert(index, { verificationUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-stone-700 mb-0.5">
                  Description / Context (Optional)
                </label>
                <input
                  type="text"
                  value={cert.description || ""}
                  onChange={(e) => updateCert(index, { description: e.target.value })}
                  className="w-full px-2 py-1 border border-stone-300 rounded text-xs focus:ring-1 focus:ring-stone-700 focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

