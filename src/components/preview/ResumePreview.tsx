import { useEffect, useRef, useState } from "react";
import { ResumeData } from "@/types/resume";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { CompactTemplate } from "./templates/CompactTemplate";

export type TemplateId = "classic" | "modern" | "compact";

interface Props {
  resume: ResumeData;
  template: TemplateId;
  scanning?: boolean;
  onPageCountChange?: (pages: number) => void;
}

const A4_RATIO = 297 / 210;

export function ResumePreview({ resume, template, scanning, onPageCountChange }: Props) {
  const pageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [pageHeightPx, setPageHeightPx] = useState(0);
  const [contentHeightPx, setContentHeightPx] = useState(0);

  useEffect(() => {
    const pageEl = pageRef.current;
    const contentEl = contentRef.current;
    if (!pageEl || !contentEl) return;

    const measure = () => {
      setPageHeightPx(pageEl.clientWidth * A4_RATIO);
      setContentHeightPx(contentEl.scrollHeight);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(pageEl);
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, [resume, template]);

  const pageCount = pageHeightPx > 0 ? Math.max(1, Math.ceil(contentHeightPx / pageHeightPx)) : 1;

  useEffect(() => {
    onPageCountChange?.(pageCount);
  }, [pageCount, onPageCountChange]);

  return (
    <div className="relative">
      <div
        ref={pageRef}
        id="resume-page"
        className="print-page relative mx-auto w-full max-w-[720px] overflow-visible bg-white px-10 py-11 shadow-page"
        style={{ minHeight: pageHeightPx ? `${pageHeightPx}px` : undefined }}
      >
        <div ref={contentRef}>
          {template === "classic" && <ClassicTemplate resume={resume} />}
          {template === "modern" && <ModernTemplate resume={resume} />}
          {template === "compact" && <CompactTemplate resume={resume} />}
        </div>

        {scanning && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-stamp/25 via-stamp/10 to-transparent" />
        )}

        {/* Page break indicators — screen only, mirrors where print will paginate */}
        {pageHeightPx > 0 &&
          Array.from({ length: pageCount - 1 }, (_, i) => (i + 1) * pageHeightPx).map((top, i) => (
            <div
              key={i}
              className="no-print pointer-events-none absolute inset-x-0 flex items-center gap-2 px-2"
              style={{ top: `${top}px` }}
            >
              <div className="h-px flex-1 border-t border-dashed border-stamp/40" />
              <span className="whitespace-nowrap font-mono text-[9px] text-stamp/60">
                akhir hal. {i + 1}
              </span>
              <div className="h-px flex-1 border-t border-dashed border-stamp/40" />
            </div>
          ))}
      </div>

      {pageCount > 1 && (
        <p className="no-print mt-2 text-center text-[11px] font-medium text-stamp">
          CV kamu {pageCount} halaman — pertimbangkan memangkas isi agar muat 1 halaman.
        </p>
      )}
    </div>
  );
}
