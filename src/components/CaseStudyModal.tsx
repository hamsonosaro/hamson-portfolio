import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";

interface Props {
  study: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ study, onClose }: Props) {
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#252a35] bg-[#12151c] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#252a35] bg-[#12151c]/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#2b6ff0]/15 px-2.5 py-0.5 text-xs font-medium text-[#86b0fa]">
              {study.discipline}
            </span>
            <span className="text-xs text-[#9aa1ad]">{study.year} · {study.client}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-[#252a35] p-1.5 text-[#9aa1ad] transition hover:border-white/30 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-7 p-6 sm:p-8">
          <div>
            <h2 id="case-study-title" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {study.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9aa1ad]">{study.summary}</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1 text-xs font-medium text-[#4ade80]">
              <CheckCircle2 size={14} /> {study.headlineMetric}
            </p>
          </div>

          <div className="h-64 overflow-hidden rounded-xl border border-[#252a35] sm:h-72">
            <ProjectMockup type={study.mockupType} />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[#252a35] bg-[#191d26] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ad]">The Problem</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d2d6de]">{study.problem}</p>
            </div>
            <div className="rounded-xl border border-[#252a35] bg-[#191d26] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9aa1ad]">Role & Stack</p>
              <p className="mt-2 text-sm font-medium text-white">{study.role}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#252a35] bg-[#12151c] px-2.5 py-0.5 text-xs text-[#d2d6de]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#9aa1ad]">
              What Was Built & Changed
            </h3>
            <ul className="mt-3 space-y-2.5">
              {study.execution.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#d2d6de]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b6ff0]" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#9aa1ad]">
              Measured Outcomes
            </h3>
            <ul className="mt-3 space-y-2">
              {study.outcome.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#eef0f4]">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#4ade80]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#252a35] pt-5">
            <p className="text-xs text-[#9aa1ad]">
              Want similar clarity or front-end precision for your team?
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Regarding: ${study.title}`)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2b6ff0] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1f5fd6]"
            >
              Discuss a project <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
