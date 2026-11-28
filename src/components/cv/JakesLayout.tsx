"use client";

import React from "react";
import { CVData } from "@/lib/cv-schema";
import { isValidUrl, sanitizeUrl, formatUrlDisplay } from "@/lib/cv-utils";

interface JakesLayoutProps {
  data: CVData;
}

export const JakesLayout: React.FC<JakesLayoutProps> = ({ data }) => {
  const { profile, education, skills, projects, experience, certifications, achievements, leadership, presentation } = data;
  const visibility = presentation.sectionVisibility || {};
  const jakesConfig = presentation.designConfig?.jakes || {
    fontFamily: "serif",
    headingColor: "#000000",
    bodyTextColor: "#111827",
    accentColor: "#000000",
    sectionDivider: true,
  };

  const fontClass =
    jakesConfig.fontFamily === "sans"
      ? "font-sans"
      : jakesConfig.fontFamily === "mono"
      ? "font-mono"
      : "font-serif";

  // Build contact items array
  const contactItems: React.ReactNode[] = [];

  if (profile.phone?.trim()) {
    contactItems.push(
      <a key="phone" href={`tel:${profile.phone.trim()}`} className="hover:underline">
        {profile.phone.trim()}
      </a>
    );
  }

  if (profile.email?.trim()) {
    contactItems.push(
      <a key="email" href={`mailto:${profile.email.trim()}`} className="hover:underline">
        {profile.email.trim()}
      </a>
    );
  }

  if (profile.linkedinUrl?.trim() && isValidUrl(profile.linkedinUrl)) {
    contactItems.push(
      <a
        key="linkedin"
        href={sanitizeUrl(profile.linkedinUrl)}
        target="_blank"
        rel="noreferrer"
        className="hover:underline"
      >
        linkedin.com/in/{formatUrlDisplay(profile.linkedinUrl).replace(/^.*linkedin\.com\/in\//, "")}
      </a>
    );
  }

  if (profile.githubUrl?.trim() && isValidUrl(profile.githubUrl)) {
    contactItems.push(
      <a
        key="github"
        href={sanitizeUrl(profile.githubUrl)}
        target="_blank"
        rel="noreferrer"
        className="hover:underline"
      >
        github.com/{formatUrlDisplay(profile.githubUrl).replace(/^.*github\.com\//, "")}
      </a>
    );
  }

  if (profile.portfolioUrl?.trim() && isValidUrl(profile.portfolioUrl)) {
    contactItems.push(
      <a
        key="portfolio"
        href={sanitizeUrl(profile.portfolioUrl)}
        target="_blank"
        rel="noreferrer"
        className="hover:underline"
      >
        {formatUrlDisplay(profile.portfolioUrl)}
      </a>
    );
  }

  if (profile.location?.trim()) {
    contactItems.push(<span key="loc">{profile.location.trim()}</span>);
  }

  return (
    <div
      className={`w-full bg-white p-8 sm:p-10 leading-snug ${fontClass}`}
      style={{ color: jakesConfig.bodyTextColor }}
    >
      {/* ─── HEADER: Name & Contact Row ─── */}
      <header className="text-center pb-3 border-b-0">
        <h1
          className="text-2xl sm:text-[28px] font-bold tracking-tight uppercase"
          style={{ color: jakesConfig.headingColor }}
        >
          {profile.fullName.trim() || "Candidate Name"}
        </h1>

        {profile.professionalHeadline?.trim() && (
          <p className="text-xs sm:text-[13px] text-stone-600 font-medium mt-0.5">
            {profile.professionalHeadline.trim()}
          </p>
        )}

        {/* Contact links separated by pipes */}
        {contactItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-stone-700 mt-1.5">
            {contactItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-stone-400 select-none">|</span>}
                {item}
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      {/* ─── SUMMARY (Optional) ─── */}
      {visibility.summary !== false && profile.showSummary && profile.summary?.trim() && (
        <section className="mt-3 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-1.5 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Summary
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-justify">
            {profile.summary.trim()}
          </p>
        </section>
      )}

      {/* ─── EDUCATION ─── */}
      {visibility.education !== false && education && education.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Education
            </h2>
          </div>

          <div className="space-y-2.5">
            {education
              .filter((item) => item.includeInCv !== false)
              .map((item) => {
                if (item.type === "undergraduate") {
                  const dateStr = item.startYear || item.expectedCompletionYear
                    ? `${item.startYear ? item.startYear : ""} – ${item.expectedCompletionYear ? item.expectedCompletionYear : "Present"}`
                    : item.currentStudyStage || "";

                  return (
                    <div key={item.id} className="text-xs cv-entry break-inside-avoid">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-stone-900">{item.institution}</span>
                        {item.location && <span className="text-stone-600">{item.location}</span>}
                      </div>
                      <div className="flex justify-between items-baseline italic text-stone-800">
                        <span>
                          {item.qualification} in {item.major}
                          {item.cgpaOrResult ? ` (GPA: ${item.cgpaOrResult})` : ""}
                        </span>
                        {dateStr && <span className="font-mono text-[11px] not-italic text-stone-600">{dateStr}</span>}
                      </div>

                      {/* Coursework & Progression */}
                      {item.showCurriculumProgression && item.curriculumProgression && item.curriculumProgression.length > 0 && (
                        <div className="mt-1 text-[11px] text-stone-700 pl-3 border-l-2 border-stone-200 space-y-0.5">
                          {item.curriculumProgression.map((curr, idx) => (
                            <div key={idx}>
                              <span className="font-medium text-stone-900">{curr.period}:</span>{" "}
                              {curr.minor && <span>Minor in {curr.minor}</span>}
                              {curr.genericCourse && curr.genericCourse.toLowerCase() !== "none" && (
                                <span>, Generic Elective: {curr.genericCourse}</span>
                              )}
                              {curr.notes && <span className="italic text-stone-500"> ({curr.notes})</span>}
                            </div>
                          ))}
                        </div>
                      )}

                      {item.relevantCoursework && item.relevantCoursework.length > 0 && (
                        <div className="mt-1 text-[11px] text-stone-600">
                          <span className="font-semibold text-stone-800">Relevant Coursework: </span>
                          {item.relevantCoursework.join(", ")}
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.type === "senior_secondary") {
                  return (
                    <div key={item.id} className="text-xs cv-entry break-inside-avoid">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-stone-900">
                          {item.schoolName || item.qualificationTitle}
                        </span>
                        {item.location && <span className="text-stone-600">{item.location}</span>}
                      </div>
                      <div className="flex justify-between items-baseline italic text-stone-800">
                        <span>
                          {item.qualificationTitle}
                          {item.stream ? ` (${item.stream})` : ""}
                          {item.result ? ` — ${item.result}` : ""}
                        </span>
                        {item.passingYear && (
                          <span className="font-mono text-[11px] not-italic text-stone-600">{item.passingYear}</span>
                        )}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
          </div>
        </section>
      )}

      {/* ─── EXPERIENCE ─── */}
      {visibility.experience !== false && experience && experience.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Experience
            </h2>
          </div>

          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id} className="text-xs cv-entry break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-stone-900">{exp.role}</span>
                  {exp.period && <span className="font-mono text-[11px] text-stone-600">{exp.period}</span>}
                </div>
                <div className="flex justify-between items-baseline italic text-stone-700">
                  <span>{exp.organization}</span>
                  {exp.location && <span className="not-italic text-[11px] text-stone-500">{exp.location}</span>}
                </div>
                {exp.description && (
                  <p className="mt-1 text-stone-800 leading-relaxed">{exp.description}</p>
                )}
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="list-disc list-outside pl-4 mt-1 space-y-0.5 text-stone-800">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="leading-snug">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── PROJECTS ─── */}
      {visibility.projects !== false && projects && projects.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Projects
            </h2>
          </div>

          <div className="space-y-3">
            {projects.map((proj) => {
              const tech = proj.techStack || (proj.technologies && proj.technologies.join(", "));
              const date = proj.period || proj.dates;

              return (
                <div key={proj.id} className="text-xs cv-entry break-inside-avoid">
                  <div className="flex justify-between items-baseline">
                    <div className="font-bold text-stone-900">
                      <span>{proj.title}</span>
                      {tech && (
                        <span className="font-normal italic text-stone-700 ml-1.5">
                          | {tech}
                        </span>
                      )}
                      {proj.projectUrl && isValidUrl(proj.projectUrl) && (
                        <a
                          href={sanitizeUrl(proj.projectUrl)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[11px] text-blue-800 hover:underline ml-2"
                        >
                          [Link]
                        </a>
                      )}
                    </div>
                    {date && <span className="font-mono text-[11px] text-stone-600">{date}</span>}
                  </div>

                  {proj.summary && (
                    <p className="mt-0.5 text-stone-800 leading-relaxed">{proj.summary}</p>
                  )}

                  {proj.highlights && proj.highlights.length > 0 && (
                    <ul className="list-disc list-outside pl-4 mt-1 space-y-0.5 text-stone-800">
                      {proj.highlights.map((h, idx) => (
                        <li key={idx} className="leading-snug">
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── TECHNICAL SKILLS ─── */}
      {visibility.skills !== false && skills && skills.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Technical Skills
            </h2>
          </div>

          <div className="space-y-1 text-xs">
            {skills.map((category) => {
              if (!category.items || category.items.length === 0) return null;
              const formattedItems = category.items.map((item) => {
                if (typeof item === "string") return item;
                return item.name;
              });

              return (
                <div key={category.id} className="leading-snug">
                  <span className="font-bold text-stone-900">{category.categoryName}: </span>
                  <span className="text-stone-800">{formattedItems.join(", ")}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── LEADERSHIP & RESPONSIBILITIES ─── */}
      {visibility.leadership !== false && leadership && leadership.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Leadership & Involvement
            </h2>
          </div>

          <div className="space-y-2">
            {leadership.map((lead) => (
              <div key={lead.id} className="text-xs cv-entry break-inside-avoid">
                <div className="flex justify-between items-baseline">
                  <div className="font-bold text-stone-900">
                    <span>{lead.role}</span>
                    {lead.organization && (
                      <span className="font-normal italic text-stone-700 ml-1.5">
                        — {lead.organization}
                      </span>
                    )}
                  </div>
                  {lead.period && <span className="font-mono text-[11px] text-stone-600">{lead.period}</span>}
                </div>
                {lead.description && (
                  <p className="mt-0.5 text-stone-800 leading-relaxed">{lead.description}</p>
                )}
                {lead.highlights && lead.highlights.length > 0 && (
                  <ul className="list-disc list-outside pl-4 mt-1 space-y-0.5 text-stone-800">
                    {lead.highlights.map((h, idx) => (
                      <li key={idx} className="leading-snug">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── CERTIFICATIONS ─── */}
      {visibility.certifications !== false && certifications && certifications.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Certifications & Honors
            </h2>
          </div>

          <div className="space-y-1.5 text-xs">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline cv-entry break-inside-avoid">
                <div>
                  <span className="font-bold text-stone-900">{cert.title}</span>
                  {cert.issuer && <span className="text-stone-700 ml-1.5">— {cert.issuer}</span>}
                </div>
                {cert.date && <span className="font-mono text-[11px] text-stone-600 shrink-0">{cert.date}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─── ACHIEVEMENTS & AWARDS ─── */}
      {visibility.achievements !== false && achievements && achievements.length > 0 && (
        <section className="mt-3.5 cv-entry break-inside-avoid">
          <div
            className="pb-0.5 mb-2 flex items-center justify-between"
            style={{
              borderBottom: jakesConfig.sectionDivider ? `1.5px solid ${jakesConfig.accentColor}` : "none",
            }}
          >
            <h2
              className="text-xs sm:text-[13px] font-bold uppercase tracking-wider"
              style={{ color: jakesConfig.headingColor }}
            >
              Honors & Achievements
            </h2>
          </div>

          <div className="space-y-1.5 text-xs">
            {achievements.map((ach) => (
              <div key={ach.id} className="flex justify-between items-baseline cv-entry break-inside-avoid">
                <div>
                  <span className="font-bold text-stone-900">{ach.title}</span>
                  {ach.category && <span className="text-stone-600 text-[11px] ml-1.5">({ach.category})</span>}
                  {ach.description && <span className="text-stone-700 ml-1.5">— {ach.description}</span>}
                </div>
                {ach.date && <span className="font-mono text-[11px] text-stone-600 shrink-0">{ach.date}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
