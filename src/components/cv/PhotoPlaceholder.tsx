"use client";

import React from "react";
import { Camera } from "lucide-react";

interface PhotoPlaceholderProps {
  show: boolean;
  photoUrl?: string;
  className?: string;
}

/**
 * Passport photograph area styled after the reference design:
 * Features a distinctive crisp white-bordered rounded frame (border-4 border-white rounded-2xl shadow-sm).
 * When photoUrl is present, renders the candidate's digital headshot.
 * When photoUrl is absent, provides a precise 35 mm × 45 mm physical paste cutout guideline.
 */
export const PhotoPlaceholder: React.FC<PhotoPlaceholderProps> = ({
  show,
  photoUrl,
  className = "",
}) => {
  if (!show) return null;

  return (
    <div
      className={`relative flex flex-col items-center justify-center shrink-0 border-4 border-white rounded-2xl text-center overflow-hidden bg-stone-100/90 shadow-sm print:shadow-none print:border-4 print:border-white ${className}`}
      style={{
        width: "38mm",
        height: "48mm",
        minWidth: "38mm",
        minHeight: "48mm",
      }}
      title={
        photoUrl
          ? "Candidate photograph"
          : "35 mm × 45 mm standard passport photo area (physical paste or upload digital file in builder)"
      }
    >
      {photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl}
          alt="Candidate photograph"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full p-2 flex flex-col items-center justify-center border border-dashed border-stone-300 rounded-xl bg-white/70 print:bg-white text-stone-500 select-none">
          <Camera className="w-5 h-5 mb-1 text-stone-400 stroke-[1.5]" />
          <span className="text-[9.5px] uppercase tracking-wider font-bold text-stone-700 leading-tight">
            Photo
          </span>
          <span className="text-[8.5px] text-stone-500 font-mono mt-0.5">
            35 × 45 mm
          </span>
          <span className="text-[7.5px] text-stone-400 italic mt-0.5 leading-tight">
            Paste photo here
          </span>
        </div>
      )}
    </div>
  );
};
