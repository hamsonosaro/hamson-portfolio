import { useEffect, useRef } from "react";
import { ArrowUpRight, CheckCircle2, Github, Globe, X } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";

interface Props {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!study) return;
    if (panelRef.current) {
      panelRef.current.scrollTop = 0;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292929]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E4E4DF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E4E4DF] bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FDD835] px-3 py-0.5 text-xs font-bold text-[#292929]">
              {study.discipline}
            </span>
            <span className="text-xs font-medium text-[#858585]">
              {study.year} · {study.client}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-xl border border-[#E4E4DF] p-1.5 text-[#858585] transition hover:border-[#292929] hover:text-[#292929]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-7 p-6 sm:p-8">
          <div>
            <h2 id="case-study-title" className="type-h3 text-[#292929]">
              {study.title}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[#858585]">{study.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-[#FAF9F5] px-3.5 py-1 text-xs font-semibold text-[#292929]">
                <CheckCircle2 size={14} className="text-emerald-600" /> {study.headlineMetric}
              </span>
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold text-[#292929] transition hover:bg-[#F4CA16]"
                >
                  <Globe size={13} /> Live Website <ArrowUpRight size={13} />
                </a>
              )}
              {study.githubUrl && (
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#292929] px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-black"
                >
                  <Github size={13} /> GitHub Repo <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="h-64 overflow-hidden rounded-2xl border border-[#E4E4DF] sm:h-72">
            <ProjectMockup type={study.mockupType} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#858585]">The Problem</p>
              <p className="mt-2 text-sm leading-relaxed text-[#292929]">{study.problem}</p>
            </div>
            <div className="rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#858585]">Role & Stack</p>
              <p className="mt-2 text-sm font-semibold text-[#292929]">{study.role}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E4E4DF] bg-white px-2.5 py-0.5 text-xs font-medium text-[#292929]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#858585]">
              What Was Built & Changed
            </h3>
            <ul className="mt-3 space-y-2.5">
              {study.execution.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292929]">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FDD835] ring-2 ring-[#292929]/15" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#858585]">
              Measured Outcomes
            </h3>
            <ul className="mt-3 space-y-2">
              {study.outcome.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292929]">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DF] pt-5">
            <p className="text-xs text-[#858585]">
              Want similar clarity or front-end precision for your team?
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Regarding: ${study.title}`)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FDD835] px-5 py-2.5 text-xs font-bold text-[#292929] transition hover:bg-[#F4CA16]"
            >
              Discuss a project <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
