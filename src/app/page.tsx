"use client";

import { useMemo, useState } from "react";
import { FileStack, Download, Sparkles, RotateCcw, FileText, ChevronDown } from "lucide-react";
import { ResumeData, SECTION_LABELS, SectionId, emptyResume, sampleResume } from "@/types/resume";
import { computeAtsScore } from "@/lib/atsScore";
import { generateResumeDocx, downloadBlob } from "@/lib/exportDocx";
import { PersonalInfoForm } from "@/components/form/PersonalInfoForm";
import { TextAreaField } from "@/components/form/Field";
import { SectionCard } from "@/components/form/SectionCard";
import { ExperienceForm } from "@/components/form/ExperienceForm";
import { EducationForm } from "@/components/form/EducationForm";
import { ProjectsForm } from "@/components/form/ProjectsForm";
import { SkillsForm } from "@/components/form/SkillsForm";
import { ResumePreview, TemplateId } from "@/components/preview/ResumePreview";
import { ScorePanel } from "@/components/score/ScorePanel";

const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: "classic", label: "Klasik" },
  { id: "modern", label: "Modern" },
  { id: "compact", label: "Ringkas" },
];

type MobileTab = "form" | "preview" | "score";

export default function Home() {
  const [resume, setResume] = useState<ResumeData>(sampleResume);
  const [template, setTemplate] = useState<TemplateId>("modern");
  const [jobDescription, setJobDescription] = useState("");
  const [scanning, setScanning] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>("form");
  const [loadedSample, setLoadedSample] = useState(true);
  const [pageCount, setPageCount] = useState(1);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);

  const score = useMemo(() => computeAtsScore(resume, jobDescription), [resume, jobDescription]);

  const moveSection = (index: number, dir: -1 | 1) => {
    const order = [...resume.sectionOrder];
    const target = index + dir;
    if (target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    setResume({ ...resume, sectionOrder: order });
  };

  const runScan = () => {
    setScanning(true);
    window.setTimeout(() => setScanning(false), 1400);
  };

  const handleExportDocx = async () => {
    setExportingDocx(true);
    setExportMenuOpen(false);
    try {
      const blob = await generateResumeDocx(resume);
      const name = (resume.personal.fullName || "cv").trim().replace(/\s+/g, "-").toLowerCase();
      downloadBlob(blob, `${name}.docx`);
    } finally {
      setExportingDocx(false);
    }
  };

  const toggleSample = () => {
    if (loadedSample) {
      setResume(emptyResume);
      setLoadedSample(false);
    } else {
      setResume(sampleResume);
      setLoadedSample(true);
    }
  };

  const sectionFormFor = (id: SectionId) => {
    switch (id) {
      case "summary":
        return (
          <TextAreaField
            label="Ringkasan Profil"
            value={resume.summary}
            onChange={(v) => setResume({ ...resume, summary: v })}
            placeholder="Ringkas pengalaman dan kekuatanmu dalam 2-3 kalimat..."
            rows={4}
          />
        );
      case "experience":
        return (
          <ExperienceForm
            value={resume.experience}
            onChange={(v) => setResume({ ...resume, experience: v })}
          />
        );
      case "education":
        return (
          <EducationForm value={resume.education} onChange={(v) => setResume({ ...resume, education: v })} />
        );
      case "projects":
        return <ProjectsForm value={resume.projects} onChange={(v) => setResume({ ...resume, projects: v })} />;
      case "skills":
        return <SkillsForm value={resume.skills} onChange={(v) => setResume({ ...resume, skills: v })} />;
    }
  };

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-20 border-b border-navy-100 bg-parchment/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-navy-600 text-paper">
              <FileStack size={16} />
            </div>
            <div>
              <p className="font-display text-[17px] font-semibold leading-none text-ink">MyResume</p>
              <p className="mt-0.5 text-[10px] leading-none text-ink/45">Penyusun CV siap-ATS</p>
            </div>
          </div>

          <div className="hidden items-center gap-2.5 md:flex">
            <div className="flex items-center gap-1 rounded-full border border-navy-100 bg-white/70 p-1">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    template === t.id ? "bg-navy-600 text-paper" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <span
              className={`whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] ${
                pageCount > 1 ? "bg-stamp-50 text-stamp" : "bg-sage-50 text-sage"
              }`}
            >
              {pageCount} hal.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSample}
              className="hidden items-center gap-1.5 rounded-md border border-navy-100 px-3 py-2 text-xs font-medium text-ink/60 hover:border-navy-400 hover:text-navy sm:flex"
              title="Reset / muat contoh"
            >
              <RotateCcw size={13} />
              {loadedSample ? "Kosongkan" : "Muat Contoh"}
            </button>
            <button
              onClick={runScan}
              className="hidden items-center gap-1.5 rounded-md border border-navy-100 px-3 py-2 text-xs font-medium text-ink/60 hover:border-navy-400 hover:text-navy sm:flex"
            >
              <Sparkles size={13} />
              Pindai
            </button>
            <div className="relative">
              <div className="flex overflow-hidden rounded-md shadow-sm">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 bg-stamp px-3.5 py-2 text-xs font-semibold text-paper transition hover:bg-stamp/90"
                >
                  <Download size={13} />
                  Unduh PDF
                </button>
                <button
                  onClick={() => setExportMenuOpen((o) => !o)}
                  aria-label="Pilihan format unduhan lain"
                  className="flex items-center border-l border-stamp/30 bg-stamp px-2 py-2 text-paper transition hover:bg-stamp/90"
                >
                  <ChevronDown size={13} />
                </button>
              </div>
              {exportMenuOpen && (
                <>
                <button
                  aria-label="Tutup menu unduh"
                  onClick={() => setExportMenuOpen(false)}
                  className="fixed inset-0 z-20 cursor-default"
                />
                <div className="absolute right-0 top-full z-30 mt-1.5 w-48 overflow-hidden rounded-md border border-navy-100 bg-white shadow-page">
                  <button
                    onClick={() => {
                      window.print();
                      setExportMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-medium text-ink hover:bg-navy-50"
                  >
                    <Download size={13} className="text-ink/50" />
                    Unduh sebagai PDF
                  </button>
                  <button
                    onClick={handleExportDocx}
                    disabled={exportingDocx}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-xs font-medium text-ink hover:bg-navy-50 disabled:opacity-50"
                  >
                    <FileText size={13} className="text-ink/50" />
                    {exportingDocx ? "Membuat file..." : "Unduh sebagai Word (.docx)"}
                  </button>
                </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-t border-navy-100 px-3 py-1.5 md:hidden">
          {(["form", "preview", "score"] as MobileTab[]).map((t) => (
            <button
              key={t}
              onClick={() => setMobileTab(t)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
                mobileTab === t ? "bg-navy-600 text-paper" : "text-ink/55"
              }`}
            >
              {t === "form" ? "Isi Data" : t === "preview" ? "Pratinjau" : "Skor ATS"}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-5 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr_360px]">
          {/* FORM COLUMN */}
          <div className={`no-print space-y-3 ${mobileTab === "form" ? "block" : "hidden"} lg:block`}>
            <PersonalInfoForm
              value={resume.personal}
              onChange={(v) => setResume({ ...resume, personal: v })}
            />
            {resume.sectionOrder.map((id, i) => (
              <SectionCard
                key={id}
                index={i + 1}
                title={SECTION_LABELS[id]}
                onMoveUp={() => moveSection(i, -1)}
                onMoveDown={() => moveSection(i, 1)}
                canMoveUp={i > 0}
                canMoveDown={i < resume.sectionOrder.length - 1}
                defaultOpen={i < 2}
              >
                {sectionFormFor(id)}
              </SectionCard>
            ))}
          </div>

          {/* PREVIEW COLUMN */}
          <div className={`${mobileTab === "preview" ? "block" : "hidden"} lg:block`}>
            <div className="no-print mb-3 flex items-center justify-between md:hidden">
              <div className="flex items-center gap-1 rounded-full border border-navy-100 bg-white/70 p-1">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      template === t.id ? "bg-navy-600 text-paper" : "text-ink/60"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:sticky lg:top-20">
              <ResumePreview
                resume={resume}
                template={template}
                scanning={scanning}
                onPageCountChange={setPageCount}
              />
              <p className="no-print mt-3 text-center text-[11px] text-ink/40">
                Klik &ldquo;Unduh PDF&rdquo; lalu pilih &ldquo;Simpan sebagai PDF&rdquo; di dialog cetak — teks tetap
                bisa dibaca mesin ATS.
              </p>
            </div>
          </div>

          {/* SCORE COLUMN */}
          <div className={`no-print ${mobileTab === "score" ? "block" : "hidden"} lg:block`}>
            <ScorePanel result={score} jobDescription={jobDescription} onJobDescriptionChange={setJobDescription} />
          </div>
        </div>
      </main>
    </div>
  );
}
