import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  X,
} from "lucide-react";
import {
  caseStudies,
  education,
  experiences,
  explorations,
  metaStrip,
  profile,
  skillGroups,
  type CaseStudy,
  type Discipline,
} from "./data/portfolio";
import ProjectMockup from "./components/ProjectMockup";
import ExplorationVisual from "./components/ExplorationVisual";
import CaseStudyModal from "./components/CaseStudyModal";

type FilterOption = "All" | Discipline;

export default function App() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAllWork, setShowAllWork] = useState(false);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredStudies =
    filter === "All"
      ? showAllWork
        ? caseStudies
        : caseStudies.filter((s) => s.featured)
      : caseStudies.filter((s) => s.discipline === filter);

  const heroStrip = [...caseStudies, ...caseStudies];

  function copyEmail() {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#0b0d12] text-[#eef0f4]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#252a35]/70 bg-[#0b0d12]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5" aria-label="Hamson Phillips home">
            <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-[#1d4ed8] via-[#2b6ff0] to-[#86b0fa] shadow-[0_0_14px_rgba(43,111,240,0.6)]" />
            <span className="text-sm font-semibold tracking-tight text-white">Hamson</span>
          </a>

          <nav className="flex items-center gap-6 text-xs font-medium text-[#9aa1ad] sm:gap-8 sm:text-sm" aria-label="Primary">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#explorations" className="transition hover:text-white">Explorations</a>
          </nav>

          <button
            onClick={() => setContactOpen(true)}
            className="rounded-full bg-[#2b6ff0] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1f5fd6]"
          >
            Hire / Audit
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-atmosphere relative overflow-hidden pt-14 sm:pt-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h1 className="text-center text-[clamp(3.2rem,11.2vw,8.6rem)] font-black leading-[0.94] tracking-[-0.045em] text-white">
              {profile.name}
            </h1>

            <div className="mt-8 max-w-xl">
              <p className="text-base font-medium leading-relaxed text-[#d2d6de] sm:text-lg">
                {profile.heroHeadline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9aa1ad]">
                {profile.heroSubline}
              </p>
            </div>
          </div>

          {/* Horizontal Showcase Strip */}
          <div className="mt-12 overflow-hidden py-2">
            <div className="animate-marquee flex w-max gap-4 px-4">
              {heroStrip.map((study, idx) => (
                <button
                  key={`${study.id}-${idx}`}
                  onClick={() => setActiveStudy(study)}
                  className="group relative h-40 w-64 shrink-0 overflow-hidden rounded-xl border border-[#252a35] bg-[#12151c] text-left transition hover:border-[#2b6ff0]/70 sm:h-48 sm:w-80"
                >
                  <ProjectMockup type={study.mockupType} compact />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 via-black/60 to-transparent px-3.5 pb-2.5 pt-6">
                    <span className="truncate text-xs font-semibold text-white">{study.title}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-[#86b0fa]">{study.discipline}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="mt-12 border-y border-[#252a35]">
            <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-7 sm:px-8 lg:grid-cols-4">
              {metaStrip.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-[#7c828e]">{item.label}</dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#eef0f4] sm:text-sm">
                    {item.available && (
                      <span className="inline-block h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                    )}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-[#7c828e]">Selected work</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent case studies.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#9aa1ad]">
              UX engineering builds, design systems, and conversion-focused UX audits built for teams that ship.
            </p>

            {/* Filter Pills */}
            <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#252a35] bg-[#12151c] p-1">
              {(["All", "UX Engineering", "UX Auditing"] as FilterOption[]).map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setFilter(opt)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-[#2b6ff0] text-white"
                        : "text-[#9aa1ad] hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                onClick={() => setActiveStudy(study)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#252a35] bg-[#12151c] transition duration-300 hover:-translate-y-0.5 hover:border-[#2b6ff0]/60"
              >
                <div className="relative h-64 overflow-hidden sm:h-[380px]">
                  <ProjectMockup type={study.mockupType} />
                  <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-[#0b0d12]/80 px-3 py-1 text-[11px] font-medium text-[#86b0fa] backdrop-blur">
                    {study.discipline}
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-2 border-t border-[#252a35] bg-[#12151c] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                  <div>
                    <h3 className="text-base font-semibold text-white transition group-hover:text-[#86b0fa]">
                      {study.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9aa1ad]">{study.headlineMetric}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#7c828e]">
                    <span>{study.year} · {study.role}</span>
                    <ArrowUpRight size={15} className="text-[#9aa1ad] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filter === "All" && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowAllWork((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full bg-[#2b6ff0] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1f5fd6]"
              >
                {showAllWork ? "Show featured only" : "See all work (6)"}
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </section>

        {/* About */}
        <section id="about" className="border-t border-[#252a35] py-24">
          <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#252a35] bg-[#12151c] px-3.5 py-1.5 text-xs font-medium text-[#d2d6de]">
                <span className="h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                Open for new projects · 3-day notice
              </span>
            </div>

            {/* Portrait Card (Attachment 2 Avatar Replacement) */}
            <div className="mx-auto mt-10 max-w-[390px]">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-3xl border border-[#252a35] bg-[#191d26] shadow-2xl">
                <img
                  src="/avatar.jpg"
                  alt="Hamson Phillips — UX Engineer and UX Auditor"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                  <span className="inline-block rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                    Hamson Phillips — UX Engineer & Auditor
                  </span>
                </div>
              </div>
            </div>

            {/* Bio Copy */}
            <div className="mt-14">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7c828e]">About</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                {profile.aboutHeading}
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9aa1ad] sm:text-base">
                {profile.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setContactOpen(true)}
                  className="rounded-full border border-[#252a35] bg-[#191d26] px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#2b6ff0] hover:bg-[#1c2230]"
                >
                  Book a 20-minute chat
                </button>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#252a35] px-4 py-2.5 text-xs font-medium text-[#d2d6de] transition hover:border-white/30 hover:text-white"
                >
                  <Github size={14} /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#252a35] px-4 py-2.5 text-xs font-medium text-[#d2d6de] transition hover:border-white/30 hover:text-white"
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Where I've worked */}
            <div className="mt-16 border-t border-[#252a35] pt-12">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#7c828e]">
                Where I’ve worked
              </h3>
              <div className="mt-6 space-y-8">
                {experiences.map((exp) => (
                  <div key={exp.company} className="grid gap-3 sm:grid-cols-[170px_1fr]">
                    <div className="text-xs text-[#7c828e]">
                      <p className="font-medium text-[#9aa1ad]">{exp.period}</p>
                      <p className="mt-0.5">{exp.location}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {exp.role} · <span className="text-[#86b0fa]">{exp.company}</span>
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9aa1ad]">{exp.summary}</p>
                      <ul className="mt-2.5 space-y-1.5">
                        {exp.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-[#d2d6de]">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2b6ff0]" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-12 border-t border-[#252a35] pt-10">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#7c828e]">
                Education & Training
              </h3>
              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <div key={edu.degree} className="grid gap-1 sm:grid-cols-[170px_1fr]">
                    <span className="text-xs text-[#7c828e]">{edu.period}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{edu.degree}</p>
                      <p className="text-xs text-[#9aa1ad]">{edu.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Capabilities */}
            <div className="mt-12 border-t border-[#252a35] pt-10 space-y-5">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2.5 text-xs font-medium text-[#7c828e]">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#252a35] bg-[#12151c] px-3 py-1 text-xs text-[#d2d6de]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explorations / Made for fun */}
        <section id="explorations" className="border-t border-[#252a35] py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-widest text-[#7c828e]">Explorations</p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Made for fun.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#9aa1ad]">
                UI token systems, WCAG studies, heuristic scorecards, and interaction experiments between sprints.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {explorations.map((item) => (
                <div
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-[#252a35] bg-[#12151c] transition hover:border-[#2b6ff0]/50"
                >
                  <div className="h-52 overflow-hidden">
                    <div className="h-full w-full transition duration-500 group-hover:scale-105">
                      <ExplorationVisual visual={item.visual} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#252a35] px-4 py-3 text-xs">
                    <span className="font-medium text-white">{item.title}</span>
                    <span className="text-[#7c828e]">{item.category} · {item.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#252a35] bg-[#0b0d12] pt-16 overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 sm:px-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full bg-[#2b6ff0]" />
              <span className="text-sm font-semibold text-white">{profile.name}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#9aa1ad]">
              UX Engineer & UX Auditor crafting accessible front-end systems and high-converting digital products.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#4ade80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
              {profile.availability}
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-white">Pages</p>
            <a href="#work" className="block text-[#9aa1ad] hover:text-white">Work</a>
            <a href="#about" className="block text-[#9aa1ad] hover:text-white">About</a>
            <a href="#explorations" className="block text-[#9aa1ad] hover:text-white">Explorations</a>
            <button onClick={() => setContactOpen(true)} className="block text-[#9aa1ad] hover:text-white">
              Contact
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-white">Elsewhere</p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="block text-[#9aa1ad] hover:text-white">
              GitHub (hamsonosaro)
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="block text-[#9aa1ad] hover:text-white">
              LinkedIn
            </a>
            <a href={profile.website} target="_blank" rel="noopener noreferrer" className="block text-[#9aa1ad] hover:text-white">
              hamson.tech
            </a>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-semibold text-white">Say hello</p>
            <a href={`mailto:${profile.email}`} className="block text-[#86b0fa] hover:underline">
              {profile.email}
            </a>
            <p className="text-[#9aa1ad]">Notice period: 3 days</p>
          </div>
        </div>

        {/* Signature Oversized Footer Watermark */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p
            aria-hidden="true"
            className="select-none text-center text-[clamp(3.2rem,12vw,9.5rem)] font-black leading-none tracking-[-0.045em] text-white/[0.04]"
          >
            {profile.name}
          </p>
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#252a35]/60 py-5 text-[11px] text-[#7c828e] sm:flex-row">
            <span>© {new Date().getFullYear()} Hamson Phillips. Engineered for clarity.</span>
            <span>UX Engineering · UX Auditing · Design Systems</span>
          </div>
        </div>
      </footer>

      {/* Case Study Detail Modal */}
      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />

      {/* Contact / Recruiter Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#252a35] bg-[#12151c] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4ade80]">
                  <Sparkles size={13} /> Available · 3-day notice
                </span>
                <h3 className="mt-1 text-xl font-bold text-white">Work with Hamson</h3>
              </div>
              <button
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="rounded-lg border border-[#252a35] p-1 text-[#9aa1ad] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#9aa1ad]">
              Hiring for a UX Engineer role or looking for a sharp UX audit on your product funnel? Reach out directly.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-[#252a35] bg-[#191d26] px-4 py-3">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-xs font-medium text-white hover:text-[#86b0fa]">
                  <Mail size={14} className="text-[#2b6ff0]" /> {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 text-[11px] text-[#9aa1ad] hover:text-white"
                >
                  {copiedEmail ? <Check size={13} className="text-[#4ade80]" /> : <Copy size={13} />}
                  {copiedEmail ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#252a35] bg-[#191d26] px-4 py-3 text-xs font-medium text-white transition hover:border-[#2b6ff0]/60"
              >
                <span className="flex items-center gap-2">
                  <Github size={14} className="text-[#86b0fa]" /> github.com/hamsonosaro
                </span>
                <ArrowUpRight size={14} className="text-[#9aa1ad]" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#252a35] bg-[#191d26] px-4 py-3 text-xs font-medium text-white transition hover:border-[#2b6ff0]/60"
              >
                <span className="flex items-center gap-2">
                  <Linkedin size={14} className="text-[#86b0fa]" /> linkedin.com/in/hamson-phillips
                </span>
                <ArrowUpRight size={14} className="text-[#9aa1ad]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
