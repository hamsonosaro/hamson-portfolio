import { useEffect } from "react";
import { ArrowUpRight, ExternalLink, FileText, Github, Globe, X } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

interface Props {
  project: CaseStudy | null;
  onClose: () => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
}

export default function ProjectPromptModal({ project, onClose, onOpenCaseStudy }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292929]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-prompt-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-[#E4E4DF] bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDD835] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#292929]">
              Primary Project
            </span>
            <h3 id="project-prompt-title" className="type-h3 mt-3 text-[#292929]">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#858585]">
              Choose where you’d like to explore this project: launch the live platform or inspect the source code on GitHub.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project options"
            className="rounded-xl border border-[#E4E4DF] p-1.5 text-[#858585] transition hover:border-[#292929] hover:text-[#292929]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl bg-[#FDD835] p-4 text-[#292929] shadow-glow transition hover:bg-[#F4CA16]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] text-[#FDD835]">
                  <Globe size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#292929]">
                    Visit Live Website
                  </p>
                  <p className="truncate font-mono text-xs text-[#292929]/80">
                    {project.liveUrl}
                  </p>
                </div>
              </div>
              <ExternalLink
                size={18}
                className="shrink-0 text-[#292929] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-4 text-[#292929] transition hover:border-[#292929] hover:bg-white"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#292929] text-white">
                  <Github size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-[#292929]">
                    View Source on GitHub
                  </p>
                  <p className="truncate font-mono text-xs text-[#858585]">
                    {project.githubUrl}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-[#858585] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#292929]"
              />
            </a>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E4E4DF] pt-4">
          <button
            type="button"
            onClick={() => {
              const target = project;
              onClose();
              onOpenCaseStudy(target);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#292929] underline decoration-[#FDD835] decoration-2 underline-offset-4 transition hover:text-black"
          >
            <FileText size={14} /> Read UX Engineering Breakdown
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#858585] hover:text-[#292929]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
