import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import {
  caseStudies,
  education,
  experiences,
  explorations,
  heroStats,
  metaStrip,
  profile,
  skillGroups,
  type CaseStudy,
  type Discipline,
} from "./data/portfolio";
import ProjectMockup from "./components/ProjectMockup";
import ExplorationVisual from "./components/ExplorationVisual";
import CaseStudyModal from "./components/CaseStudyModal";
import ProjectPromptModal from "./components/ProjectPromptModal";

type FilterOption = "All" | "Primary" | Discipline;

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

function StatIcon({ icon }: { icon: (typeof heroStats)[number]["icon"] }) {
  switch (icon) {
    case "briefcase":
      return <Briefcase size={16} className="text-[#292929]" />;
    case "trending":
      return <TrendingUp size={16} className="text-[#292929]" />;
    case "sparkles":
      return <Sparkles size={16} className="text-[#292929]" />;
    case "shield":
      return <ShieldCheck size={16} className="text-[#292929]" />;
  }
}

type BlobVariant = "hero" | "projects" | "about" | "skills" | "explorations";

const blobPresets: Record<
  BlobVariant,
  Array<{ className: string; color: string }>
> = {
  hero: [
    { className: "-left-24 bottom-24 h-72 w-72 opacity-35 blur-[105px]", color: "#FF8A65" },
    { className: "right-[12%] top-12 h-80 w-80 opacity-40 blur-[120px]", color: "#FDD835" },
  ],
  projects: [
    { className: "-left-20 top-16 h-72 w-72 opacity-35 blur-[110px]", color: "#FF8A65" },
    { className: "-right-16 top-[42%] h-80 w-80 opacity-40 blur-[120px]", color: "#FDD835" },
    { className: "left-[24%] -bottom-12 h-64 w-64 opacity-30 blur-[105px]", color: "#FF8A65" },
  ],
  about: [
    { className: "right-[6%] top-14 h-72 w-72 opacity-40 blur-[116px]", color: "#FDD835" },
    { className: "-left-16 bottom-12 h-72 w-72 opacity-35 blur-[110px]", color: "#FF8A65" },
  ],
  skills: [
    { className: "left-[36%] -top-12 h-64 w-64 opacity-35 blur-[105px]", color: "#FF8A65" },
    { className: "-right-16 bottom-8 h-72 w-72 opacity-40 blur-[116px]", color: "#FDD835" },
  ],
  explorations: [
    { className: "-left-16 top-16 h-72 w-72 opacity-40 blur-[116px]", color: "#FDD835" },
    { className: "right-[8%] bottom-10 h-72 w-72 opacity-35 blur-[110px]", color: "#FF8A65" },
  ],
};

function AmbientBlobs({ variant }: { variant: BlobVariant }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {blobPresets[variant].map((blob, idx) => (
        <div
          key={`${variant}-${idx}`}
          className={`animate-blob-drift absolute rounded-full ${blob.className}`}
          style={{
            backgroundColor: blob.color,
            animationDelay: `${idx * -4.5}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAllWork, setShowAllWork] = useState(false);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [promptProject, setPromptProject] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const copyTimerRef = useRef<number | null>(null);

  const primaryFlagship =
    caseStudies.find((s) => s.id === "terka-nong-properties") ?? caseStudies[0];
  const secondaryStudies = caseStudies.filter((s) => s.id !== primaryFlagship?.id);

  const filteredSecondary =
    filter === "All"
      ? showAllWork
        ? secondaryStudies
        : secondaryStudies.filter((s) => s.featured)
      : filter === "Primary"
      ? secondaryStudies.filter((s) => s.isPrimary)
      : secondaryStudies.filter((s) => s.discipline === filter);

  const showFlagship =
    Boolean(primaryFlagship) &&
    (filter === "All" || filter === "Primary" || filter === primaryFlagship.discipline);

  const heroStrip = [...caseStudies, ...caseStudies];

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) {
          setActiveNav("home");
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const anyModalOpen = Boolean(activeStudy || promptProject || contactOpen);
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeStudy, promptProject, contactOpen]);

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [contactOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  }

  function handleProjectCardClick(study: CaseStudy) {
    if (study.liveUrl || study.githubUrl) {
      setPromptProject(study);
    } else {
      setActiveStudy(study);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#292929]">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E4E4DF]/80 bg-[#F5F5F2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-2.5"
            aria-label="Hamson Phillips home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDD835] font-display text-base font-bold text-[#292929] shadow-sm">
              H
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-tight text-[#292929]">
                HAMSON PHILLIPS
              </span>
              <span className="block text-[11px] font-medium text-[#858585]">
                {profile.domain}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveNav(item.id)}
                  className={`relative py-1 text-sm font-medium transition ${
                    isActive ? "font-semibold text-[#292929]" : "text-[#858585] hover:text-[#292929]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-[#FDD835]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setContactOpen(true)}
              className="hidden rounded-full bg-[#292929] px-5 py-2 text-xs font-semibold text-white transition hover:bg-black sm:inline-flex sm:items-center sm:gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-[#FDD835]" />
              Hire / Book Audit
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E4DF] bg-white text-[#292929] md:hidden"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E4E4DF] bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    activeNav === item.id
                      ? "bg-[#FDD835] font-bold text-[#292929]"
                      : "text-[#292929] hover:bg-[#F5F5F2]"
                  }`}
                >
                  {item.label}
                  <ArrowRight size={14} />
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactOpen(true);
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#292929] px-4 py-3 text-sm font-semibold text-[#FDD835]"
              >
                Hire / Book UX Audit
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION (Reference Patterned Split Editorial Layout) */}
        <section id="home" className="hero-warm-aura relative scroll-mt-20 overflow-hidden pt-10 pb-12 sm:pt-14 lg:pt-16 lg:pb-16">
          <AmbientBlobs variant="hero" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
              {/* Left Column: Intro, H1, CTAs, 4-Column Stats Box */}
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#858585]">
                    {profile.heroEyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-white px-3 py-1 text-xs font-medium text-[#292929] shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {profile.availability}
                  </span>
                </div>

                <h1 className="type-h1 mt-4 text-[#292929]">
                  {profile.name}
                  <span className="mt-2 block text-[#292929]">
                    <span className="inline-block rounded-2xl bg-[#FDD835] px-3.5 py-1 text-[#292929] shadow-sm">
                      UX Engineer
                    </span>{" "}
                    <span className="text-[#292929]">&amp; Auditor</span>
                  </span>
                </h1>

                <p className="type-body mt-5 max-w-xl text-[#858585]">
                  {profile.heroHeadline}
                </p>

                {/* Primary CTA + Secondary Action Row */}
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FDD835] px-6 py-3.5 font-display text-sm font-bold text-[#292929] shadow-glow transition hover:-translate-y-0.5 hover:bg-[#F4CA16]"
                  >
                    View My Work <ArrowRight size={17} />
                  </a>

                  <button
                    onClick={() => setContactOpen(true)}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#E4E4DF] bg-white py-2 pl-2 pr-5 text-left shadow-sm transition hover:border-[#292929]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#292929] text-[#FDD835] transition group-hover:scale-105">
                      <Play size={14} className="ml-0.5 fill-current" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-xs font-bold text-[#292929]">Book 20-Min Intro</span>
                      <span className="block text-[11px] text-[#858585]">Audit &amp; Engineering</span>
                    </span>
                  </button>
                </div>

                {/* 4-Column Metrics Card (Matching Reference Image Stats Bar) */}
                <div className="mt-9 overflow-hidden rounded-2xl border border-[#E4E4DF] bg-white shadow-card">
                  <div className="grid grid-cols-2 divide-y divide-[#E4E4DF] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {heroStats.map((stat) => (
                      <div key={stat.label} className="p-4 sm:p-5">
                        <div className="flex items-center justify-between">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF6C4]">
                            <StatIcon icon={stat.icon} />
                          </span>
                        </div>
                        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-[#292929] sm:text-[26px]">
                          {stat.value}
                        </p>
                        <p className="mt-0.5 whitespace-pre-line text-xs leading-snug text-[#858585]">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Portrait Centerpiece + Floating Cards + Social Rail */}
              <div className="relative mx-auto flex w-full max-w-md flex-col items-center lg:max-w-none lg:flex-row lg:justify-end">
                <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
                  {/* Orbital Decorative Rings & Sunlit Glow */}
                  <div
                    aria-hidden="true"
                    className="animate-spin-slow pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#292929]/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-48 w-48 rounded-full bg-[#FDD835]/50 blur-[70px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 -left-6 h-48 w-48 rounded-full bg-[#FF8A65]/40 blur-[70px]"
                  />

                  {/* Portrait Container */}
                  <div className="group/portrait relative aspect-[4/4.6] overflow-hidden rounded-[32px] border-4 border-white bg-[#EAE8E1] shadow-2xl">
                    <img
                      src="/avatar.jpg"
                      alt="Hamson Phillips — UX Engineer and UX Auditor"
                      className="h-full w-full object-cover object-top grayscale-0 transition duration-500 ease-out group-hover/portrait:scale-[1.02] group-hover/portrait:grayscale group-hover/portrait:contrast-125 group-hover/portrait:brightness-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-black/0 via-black/0 to-black/25 opacity-0 mix-blend-multiply transition duration-500 ease-out group-hover/portrait:opacity-100"
                    />                    {/* Visible two-tone blurry color glow on top of hero image */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 transition duration-500 ease-out group-hover/portrait:opacity-0"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 92% 14%, rgba(253, 216, 53, 0.72) 0%, rgba(253, 216, 53, 0.28) 32%, transparent 62%), radial-gradient(circle at 10% 86%, rgba(255, 138, 101, 0.68) 0%, rgba(255, 138, 101, 0.25) 34%, transparent 64%), radial-gradient(circle at 8% 16%, rgba(255, 138, 101, 0.34) 0%, transparent 42%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="animate-blob-drift pointer-events-none absolute -right-8 -top-8 z-10 h-48 w-48 rounded-full bg-[#FDD835]/65 blur-[36px]"
                    />
                    <div
                      aria-hidden="true"
                      className="animate-blob-drift pointer-events-none absolute -bottom-10 -left-8 z-10 h-52 w-52 rounded-full bg-[#FF8A65]/60 blur-[40px]"
                      style={{ animationDelay: "-5s" }}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#292929]/55 to-transparent" />
                    <div className="absolute left-4 top-4 z-20">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#292929] shadow-sm backdrop-blur">
                        <span className="h-2 w-2 rounded-full bg-[#FDD835]" />
                        Abuja Â· Queensland Remote
                      </span>
                    </div>
                    {/* Floating Selected Works Card (Bottom Center of hero image) */}
                    <a
                      href="#projects"
                      className="group/cta absolute bottom-4 left-1/2 z-30 flex w-max -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-[#FDD835]"
                    >
                      <div className="leading-none text-left">
                        <span className="block font-mono text-[7px] font-semibold uppercase tracking-[0.18em] text-[#858585]">
                          Portfolio
                        </span>
                        <span className="mt-0.5 block font-display text-[10px] font-bold text-[#292929]">
                          Selected Works
                        </span>
                      </div>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDD835] text-[#292929] transition group-hover/cta:translate-x-0.5">
                        <ArrowRight size={12} />
                      </span>
                    </a>
                  </div>

                  {/* Floating Role Card (Centered in middle band of parent, clear of portrait face) */}
                  <div className="mt-4 flex justify-center sm:pointer-events-none sm:absolute sm:inset-x-0 sm:top-[56%] sm:z-20 sm:mt-0 sm:px-4">
                    <div className="animate-float-slow pointer-events-auto w-full max-w-[280px] rounded-2xl border border-[#E4E4DF] bg-white/95 p-3.5 shadow-card backdrop-blur-md">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDD835] text-[#292929]">
                          <Sparkles size={17} />
                        </span>
                        <div>
                          <p className="font-display text-xs font-bold uppercase tracking-wider text-[#292929]">
                            UX Engineer &amp; Auditor
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-[#858585]">
                            Turning user friction into clean, high-converting digital products.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>


                </div>

                {/* Vertical Social Rail (Right Edge on Desktop, Row on Mobile/Tablet) */}
                <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:ml-6 lg:mt-0 lg:flex-col">
                  {[
                    { label: "GitHub", href: profile.github, icon: <Github size={15} /> },
                    { label: "LinkedIn", href: profile.linkedin, icon: <Linkedin size={15} /> },
                    { label: "Website", href: profile.website, icon: <Globe size={15} /> },
                    { label: "Email", href: `mailto:${profile.email}`, icon: <Mail size={15} /> },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4DF] bg-white px-3 py-2 text-xs font-semibold text-[#292929] shadow-sm transition hover:border-[#FDD835] hover:bg-[#FFF6C4]"
                    >
                      {social.icon}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Hero Scroll & Tagline Strip (Matching Reference Pattern) */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DF] pt-5 text-xs font-medium text-[#858585]">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 font-mono uppercase tracking-[0.2em] text-[#292929] transition hover:text-black"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FDD835]">
                  <ArrowDown size={11} />
                </span>
                Scroll to Explore
              </a>
              <span className="font-mono uppercase tracking-[0.2em] text-[#858585]">
                Design Â· Audit Â· Engineer
              </span>
            </div>
          </div>

          {/* Horizontal Showcase Marquee Strip */}
          <div className="mt-8 overflow-hidden py-3">
            <div className="animate-marquee flex w-max gap-5 px-4">
              {heroStrip.map((study, idx) => {
                const isDuplicate = idx >= caseStudies.length;
                return (
                  <button
                    key={`${study.id}-${idx}`}
                    type="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    aria-hidden={isDuplicate || undefined}
                    onClick={() => handleProjectCardClick(study)}
                    className="group relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl border text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-56 sm:w-[24rem]"
                    style={{ borderColor: study.theme.primary + "40", background: study.theme.background }}
                  >
                    <div className="h-full w-full grayscale-0 transition duration-500 ease-out group-hover:scale-[1.02] group-hover:grayscale group-hover:contrast-125 group-hover:brightness-[0.82]">
                      <ProjectMockup study={study} compact />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[1] bg-black/0 shadow-none transition duration-500 ease-out group-hover:bg-black/20 group-hover:shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-4 pb-3 pt-12"
                      style={{ background: `linear-gradient(to top, ${study.theme.primary}EE 0%, ${study.theme.primary}99 42%, transparent 100%)` }}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold leading-tight sm:text-[16px]" style={{ fontFamily: study.theme.fontDisplay, color: study.theme.background }}>
                          {study.title}
                        </p>
                        <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em]" style={{ fontFamily: study.theme.fontBody, color: study.theme.secondary }}>
                          {study.discipline}
                        </p>
                      </div>
                      <span className="ml-3 shrink-0 rounded-full px-2.5 py-1 text-[9px] font-bold" style={{ background: study.theme.secondary, color: study.theme.primary }}>
                        {study.year}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="mt-8 border-y border-[#E4E4DF] bg-white/70">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
              {metaStrip.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#858585]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#292929]">
                    {item.available && (
                      <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    )}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="relative scroll-mt-20 overflow-hidden">
          <AmbientBlobs variant="projects" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#292929]">
                Featured &amp; Primary Projects
              </span>
              <h2 className="type-h2 mt-3 text-[#292929]">
                Selected work that ships &amp; converts.
              </h2>
              <p className="type-body mt-2.5 max-w-2xl text-[#858585]">
                Explore my primary live platforms, production UX engineering builds, and forensic UX audits.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E4E4DF] bg-white p-1.5 shadow-sm">
              {(["All", "Primary", "UX Engineering", "UX Auditing"] as FilterOption[]).map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => setFilter(opt)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#FDD835] text-[#292929] shadow-sm"
                        : "text-[#858585] hover:text-[#292929]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* PRIMARY FLAGSHIP PROJECT SPOTLIGHT (Terka-Nong Properties Hub) */}
          {showFlagship && (
            <article
              onClick={() => setPromptProject(primaryFlagship)}
              className="group mt-10 cursor-pointer overflow-hidden rounded-3xl border-2 border-[#FDD835] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                {/* Visual Preview */}
                <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[390px]">
                  <ProjectMockup study={primaryFlagship} />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#292929] shadow-sm">
                      â˜… Primary Project
                    </span>
                    <span className="rounded-full bg-[#292929] px-3 py-1 text-xs font-semibold text-white">
                      {primaryFlagship.year} Â· Live
                    </span>
                  </div>
                </div>

                {/* Details + Direct Action Buttons */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#858585]">
                      <span>{primaryFlagship.client}</span>
                      <span>Â·</span>
                      <span>{primaryFlagship.role}</span>
                    </div>

                    <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight transition group-hover:opacity-90 sm:text-4xl" style={{ fontFamily: primaryFlagship.theme.fontDisplay, color: primaryFlagship.theme.text }}>
                      {primaryFlagship.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ fontFamily: primaryFlagship.theme.fontBody, color: primaryFlagship.theme.text, opacity: 0.72 }}>
                      {primaryFlagship.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {primaryFlagship.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E4E4DF] bg-[#F5F5F2] px-3 py-1 text-xs font-medium text-[#292929]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Prompt Trigger & Direct Links */}
                  <div className="mt-8 space-y-3 border-t border-[#E4E4DF] pt-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPromptProject(primaryFlagship);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-6 py-3 font-display text-sm font-bold text-[#292929] shadow-glow transition hover:bg-[#F4CA16]"
                      >
                        Launch Project / GitHub <ArrowUpRight size={16} />
                      </button>

                      <a
                        href={primaryFlagship.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-[#FAF9F5] px-4 py-2.5 text-xs font-semibold text-[#292929] transition hover:border-[#292929] hover:bg-white"
                      >
                        <Globe size={14} /> terka-nongpropertieshub.com <ExternalLink size={12} />
                      </a>

                      <a
                        href={primaryFlagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-[#292929] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-black"
                      >
                        <Github size={14} /> GitHub Repo <ArrowUpRight size={12} />
                      </a>
                    </div>
                    <p className="text-xs text-[#858585]">
                      Click anywhere on this project card or its button to visit{" "}
                      <span className="font-semibold text-[#292929]">terka-nongpropertieshub.com</span>{" "}
                      or open the GitHub repository.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* OTHER PRIMARY & FEATURED CASE STUDIES GRID */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredSecondary.map((study) => (
              <article
                key={study.id}
                onClick={() => setActiveStudy(study)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                style={{ borderColor: study.theme.primary + '22', background: study.theme.background }}
              >
                <div className="relative h-60 overflow-hidden sm:h-72">
                  <ProjectMockup study={study} />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    {study.isPrimary && (
                      <span className="rounded-full px-3 py-1 text-[11px] font-bold" style={{ background: study.theme.secondary, color: study.theme.primary }}>
                        Primary
                      </span>
                    )}
                    <span className="rounded-full px-3 py-1 text-[11px] font-medium text-white backdrop-blur" style={{ background: study.theme.primary + 'E6' }}>
                      {study.discipline}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#858585]">
                      <span>{study.client}</span>
                      <span>{study.year}</span>
                    </div>
                    <h3 className="mt-2 text-[1.35rem] font-semibold leading-tight tracking-tight transition group-hover:opacity-90 sm:text-[1.6rem]" style={{ fontFamily: study.theme.fontDisplay, color: study.theme.text }}>
                      {study.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed sm:text-sm" style={{ fontFamily: study.theme.fontBody, color: study.theme.text, opacity: 0.72 }}>
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4DF] pt-4">
                    <span className="rounded-full px-3 py-1 text-[11px] font-semibold" style={{ background: study.theme.secondary + '2E', color: study.theme.primary, fontFamily: study.theme.fontBody }}>
                      {study.headlineMetric}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStudy(study);
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FDD835]" style={{ color: study.theme.primary }}
                    >
                      Inspect Case Study{" "}
                      <ArrowUpRight
                        size={15}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filter === "All" && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowAllWork((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-6 py-3 font-display text-xs font-bold text-[#292929] shadow-sm transition hover:border-[#292929] hover:bg-[#FDD835]"
              >
                {showAllWork ? "Show featured projects only" : `View all ${caseStudies.length} projects`}
                <ArrowRight size={14} />
              </button>
            </div>
          )}
          </div>
        </section>

        {/* ABOUT & EXPERIENCE SECTION */}
        <section id="about" className="relative scroll-mt-20 overflow-hidden border-t border-[#E4E4DF] bg-white/50 py-20 lg:py-24">
          <AmbientBlobs variant="about" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              {/* Left: Editorial Bio */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#292929]">
                  About Hamson
                </span>
                <h2 className="type-h2 mt-3 text-[#292929]">
                  {profile.aboutHeading}
                </h2>
                <div className="type-body mt-5 space-y-4 text-[#858585]">
                  {profile.aboutParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setContactOpen(true)}
                    className="rounded-full bg-[#FDD835] px-6 py-3 font-display text-xs font-bold text-[#292929] shadow-sm transition hover:bg-[#F4CA16]"
                  >
                    Book a 20-minute chat
                  </button>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#292929] transition hover:border-[#292929]"
                  >
                    <Github size={14} /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#292929] transition hover:border-[#292929]"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                </div>
              </div>

              {/* Right: Experience & Education Bento Cards */}
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#E4E4DF] bg-white p-6 shadow-card sm:p-8">
                  <h3 className="type-h3 text-[#292929]">Where Iâ€™ve worked</h3>
                  <div className="mt-6 space-y-6 divide-y divide-[#E4E4DF]">
                    {experiences.map((exp, idx) => (
                      <div key={exp.company} className={idx > 0 ? "pt-6" : ""}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display text-lg font-bold text-[#292929]">
                            {exp.role} Â· <span className="rounded bg-[#FFF6C4] px-2 py-0.5">{exp.company}</span>
                          </span>
                          <span className="rounded-full border border-[#E4E4DF] bg-[#F5F5F2] px-3 py-0.5 font-mono text-[11px] font-medium text-[#292929]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#858585]">{exp.location}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#292929]">{exp.summary}</p>
                        <ul className="mt-3 space-y-1.5">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#858585]">
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FDD835]" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[#E4E4DF] bg-white p-6 shadow-card sm:p-8">
                  <h3 className="type-h3 text-[#292929]">Education &amp; Training</h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {education.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-4"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#858585]">
                          {edu.period}
                        </span>
                        <p className="mt-1.5 font-display text-sm font-bold leading-snug text-[#292929]">
                          {edu.degree}
                        </p>
                        <p className="mt-1 text-xs text-[#858585]">{edu.institution}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS & CAPABILITIES SECTION */}
        <section id="skills" className="relative scroll-mt-20 overflow-hidden">
          <AmbientBlobs variant="skills" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#292929]">
              Tools &amp; Capabilities
            </span>
            <h2 className="type-h2 mt-3 text-[#292929]">
              Bridging design craft, front-end code &amp; UX forensics.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <div
                key={group.label}
                className="flex flex-col justify-between rounded-3xl border border-[#E4E4DF] bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover sm:p-7"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDD835] font-display text-sm font-bold text-[#292929]">
                    0{idx + 1}
                  </span>
                  <h3 className="type-h3 mt-4 text-[#292929]">{group.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#858585]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E4E4DF] pt-5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E4E4DF] bg-[#F5F5F2] px-3 py-1 text-xs font-semibold text-[#292929] transition hover:border-[#FDD835] hover:bg-[#FFF6C4]"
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

        {/* EXPLORATIONS ("MADE FOR FUN") */}
        <section id="explorations" className="relative scroll-mt-20 overflow-hidden border-t border-[#E4E4DF] bg-white/40 py-20 lg:py-24">
          <AmbientBlobs variant="explorations" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#292929]">
                  Explorations
                </span>
                <h2 className="type-h2 mt-3 text-[#292929]">Made for fun.</h2>
              </div>
              <p className="type-body max-w-md text-[#858585]">
                UI token systems, WCAG studies, heuristic scorecards, and interaction experiments between sprints.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {explorations.map((item) => (
                <div
                  key={item.id}
                  className="group overflow-hidden rounded-3xl border border-[#E4E4DF] bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
                >
                  <div className="h-52 overflow-hidden">
                    <div className="h-full w-full transition duration-500 group-hover:scale-105">
                      <ExplorationVisual visual={item.visual} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E4E4DF] px-5 py-3.5 text-xs">
                    <span className="font-display text-sm font-bold text-[#292929]">{item.title}</span>
                    <span className="rounded-full bg-[#F5F5F2] px-2.5 py-0.5 font-medium text-[#858585]">
                      {item.category} Â· {item.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="relative overflow-hidden rounded-[32px] border border-[#E4E4DF] bg-white p-8 shadow-card sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="animate-blob-drift pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FDD835]/45 blur-[72px]"
            />
            <div
              aria-hidden="true"
              className="animate-blob-drift pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#FF8A65]/35 blur-[72px]"
              style={{ animationDelay: "-6s" }}
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#292929]">
                  Letâ€™s Collaborate
                </span>
                <h2 className="type-h2 mt-3 text-[#292929]">
                  Need a sharp UX Engineer or a conversion-focused UX Audit?
                </h2>
                <p className="type-body mt-3 max-w-xl text-[#858585]">
                  Available immediately for full-time remote roles, product sprints, and forensic usability audits with a 3-day notice period.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setContactOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-6 py-3.5 font-display text-sm font-bold text-[#292929] shadow-glow transition hover:bg-[#F4CA16]"
                  >
                    Start a Conversation <ArrowUpRight size={16} />
                  </button>
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-[#FAF9F5] px-5 py-3.5 text-xs font-semibold text-[#292929] transition hover:border-[#292929]"
                  >
                    {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    {copiedEmail ? "Email Copied!" : profile.email}
                  </button>
                </div>
              </div>

              <div className="grid gap-3">
                <a
                  href={primaryFlagship.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-4 transition hover:border-[#FDD835] hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDD835] text-[#292929]">
                      <Globe size={18} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#292929]">Primary Project</p>
                      <p className="text-xs text-[#858585]">terka-nongpropertieshub.com</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#858585]" />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-4 transition hover:border-[#FDD835] hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] text-white">
                      <Github size={18} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#292929]">GitHub</p>
                      <p className="text-xs text-[#858585]">github.com/hamsonosaro</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#858585]" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] p-4 transition hover:border-[#FDD835] hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] text-[#FDD835]">
                      <Linkedin size={18} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#292929]">LinkedIn</p>
                      <p className="text-xs text-[#858585]">linkedin.com/in/hamson-phillips</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#858585]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="overflow-hidden border-t border-[#E4E4DF] bg-white pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FDD835] font-display text-xs font-bold text-[#292929]">
                H
              </span>
              <span className="font-display text-sm font-bold text-[#292929]">{profile.name}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#858585]">
              UX Engineer &amp; UX Auditor crafting accessible front-end systems and high-converting digital products.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#292929]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability}
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-[#292929]">Sections</p>
            <a href="#home" className="block text-[#858585] hover:text-[#292929]">Home</a>
            <a href="#projects" className="block text-[#858585] hover:text-[#292929]">Projects</a>
            <a href="#about" className="block text-[#858585] hover:text-[#292929]">About</a>
            <a href="#skills" className="block text-[#858585] hover:text-[#292929]">Skills</a>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-[#292929]">Primary Links</p>
            <a
              href={primaryFlagship.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#858585] hover:text-[#292929]"
            >
              Terka-Nong Properties Hub
            </a>
            <a
              href={primaryFlagship.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#858585] hover:text-[#292929]"
            >
              Terka-Nong GitHub Repo
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="block text-[#858585] hover:text-[#292929]">
              GitHub (hamsonosaro)
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="block text-[#858585] hover:text-[#292929]">
              LinkedIn
            </a>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-[#292929]">Say hello</p>
            <a href={`mailto:${profile.email}`} className="block font-semibold text-[#292929] underline decoration-[#FDD835] decoration-2 underline-offset-4">
              {profile.email}
            </a>
            <p className="text-[#858585]">Domain: {profile.domain}</p>
            <p className="text-[#858585]">Notice period: 3 days</p>
          </div>
        </div>

        {/* Signature Oversized Footer Watermark */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p
            aria-hidden="true"
            className="select-none text-center font-display text-[clamp(3rem,11.5vw,9rem)] font-bold leading-none tracking-[-0.04em] text-[#292929]/[0.05]"
          >
            {profile.name}
          </p>
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E4E4DF] py-5 text-[11px] text-[#858585] sm:flex-row">
            <span>Â© {new Date().getFullYear()} {profile.name} Â· {profile.domain}. Engineered for clarity.</span>
            <span>UX Engineering Â· UX Auditing Â· Design Systems</span>
          </div>
        </div>
      </footer>

      {/* Project Website / GitHub Prompt Modal */}
      <ProjectPromptModal
        project={promptProject}
        onClose={() => setPromptProject(null)}
        onOpenCaseStudy={(study) => setActiveStudy(study)}
      />

      {/* Case Study Detail Modal */}
      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />

      {/* Contact / Recruiter Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292929]/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E4E4DF] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDD835] px-3 py-0.5 text-xs font-bold text-[#292929]">
                  <Sparkles size={12} /> Available Â· 3-day notice
                </span>
                <h3 id="contact-dialog-title" className="type-h3 mt-2 text-[#292929]">
                  Work with Hamson
                </h3>
              </div>
              <button
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="rounded-xl border border-[#E4E4DF] p-1.5 text-[#858585] hover:border-[#292929] hover:text-[#292929]"
              >
                <X size={16} />
              </button>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#858585]">
              Hiring for a UX Engineer role or looking for a sharp UX audit on your product funnel? Reach out directly.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] px-4 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-xs font-semibold text-[#292929] hover:underline"
                >
                  <Mail size={14} className="text-[#292929]" /> {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#292929] shadow-sm hover:bg-[#FDD835]"
                >
                  {copiedEmail ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                  {copiedEmail ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] px-4 py-3 text-xs font-semibold text-[#292929] transition hover:border-[#FDD835] hover:bg-white"
              >
                <span className="flex items-center gap-2">
                  <Github size={14} /> github.com/hamsonosaro
                </span>
                <ArrowUpRight size={14} className="text-[#858585]" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#E4E4DF] bg-[#FAF9F5] px-4 py-3 text-xs font-semibold text-[#292929] transition hover:border-[#FDD835] hover:bg-white"
              >
                <span className="flex items-center gap-2">
                  <Linkedin size={14} /> linkedin.com/in/hamson-phillips
                </span>
                <ArrowUpRight size={14} className="text-[#858585]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}





