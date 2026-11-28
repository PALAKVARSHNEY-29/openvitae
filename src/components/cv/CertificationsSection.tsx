"use client";

import React from "react";
import { CertificationRecord } from "@/lib/cv-schema";
import { isValidUrl, sanitizeUrl, formatUrlDisplay } from "@/lib/cv-utils";

interface CertificationsSectionProps {
  certifications: CertificationRecord[];
  themeAccent: string;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  certifications,
  themeAccent,
}) => {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section className="mb-5 cv-entry break-inside-avoid">
      <div
        className="cv-section-heading border-b-2 pb-1 mb-3.5 flex items-center justify-between"
        style={{ borderColor: themeAccent }}
      >
        <h2
          className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-900"
          style={{ color: themeAccent }}
        >
          Certifications & Participation
        </h2>
      </div>

      <div className="space-y-3">
        {certifications.map((cert) => (
          <div key={cert.id} className="cv-entry break-inside-avoid text-sm">
            <div className="flex justify-between items-baseline gap-4">
              <div className="font-semibold text-stone-900">
                {cert.title}
                {cert.issuer && (
                  <span className="font-normal text-stone-600 text-xs sm:text-sm ml-1.5">
                    — {cert.issuer}
                  </span>
                )}
              </div>
              {cert.date && (
                <div className="font-mono text-xs text-stone-600 shrink-0 text-right">
                  {cert.date}
                </div>
              )}
            </div>

            {cert.description && (
              <p className="text-xs sm:text-sm text-stone-700 mt-0.5 leading-relaxed">
                {cert.description}
              </p>
            )}

            {isValidUrl(cert.verificationUrl) && (
              <div className="mt-1 text-xs">
                <a
                  href={sanitizeUrl(cert.verificationUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline text-stone-700 font-mono text-[11.5px]"
                >
                  <span className="font-sans text-stone-500 mr-1">Verification:</span>
                  {formatUrlDisplay(cert.verificationUrl)}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
