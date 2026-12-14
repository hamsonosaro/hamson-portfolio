import type { CaseStudy } from "@/data/portfolio";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

interface Props {
  type: CaseStudy["mockupType"];
  compact?: boolean;
}

export default function ProjectMockup({ type, compact = false }: Props) {
  if (type === "terka-nong") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFECE4] via-[#F7F5EE] to-[#FDF2B8] p-4 sm:p-7">
        {/* Subtle decorative warm ring */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#FDD835]/60 bg-[#FDD835]/20 blur-xl" />
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#292929]/10 bg-white shadow-card">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between gap-2 border-b border-[#E4E4DF] bg-[#FAF9F5] px-3 py-2 text-[11px] sm:px-3.5">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#292929]/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#292929]/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDD835]" />
            </div>
            <span className="flex min-w-0 items-center gap-1.5 truncate rounded-full border border-[#E4E4DF] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#292929]">
              <Globe size={11} className="shrink-0 text-[#292929]" />
              <span className="truncate">terka-nongpropertieshub.com</span>
            </span>
            <span className="shrink-0 rounded-full bg-[#FDD835] px-2 py-0.5 text-[10px] font-bold text-[#292929]">
              LIVE
            </span>
          </div>

          <div className={`grid gap-3.5 p-4 ${compact ? "grid-cols-1" : "sm:grid-cols-[1.25fr_0.95fr]"}`}>
            {/* Property Discovery Showcase */}
            <div className="space-y-3 rounded-xl border border-[#E4E4DF] bg-[#FAF9F5] p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#292929]">
                  <Building2 size={14} className="text-[#292929]" /> Terka-Nong Properties Hub
                </span>
                <span className="rounded-full bg-[#292929] px-2 py-0.5 text-[10px] font-medium text-[#FDD835]">
                  Verified Listings
                </span>
              </div>

              <div className="rounded-lg border border-[#E4E4DF] bg-white p-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#292929]">Luxury Terrace Duplex</span>
                  <span className="font-mono font-bold text-[#292929]">₦85M</span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-[#858585]">
                  <MapPin size={10} /> Maitama · 4 Bed · Smart Access
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="rounded-md bg-[#FDD835] px-2.5 py-1 text-[10px] font-bold text-[#292929]">
                    Schedule Viewing
                  </span>
                  <span className="rounded-md border border-[#E4E4DF] px-2 py-1 text-[10px] font-medium text-[#292929]">
                    Save Listing
                  </span>
                </div>
              </div>
            </div>

            {!compact && (
              <div className="flex flex-col justify-between rounded-xl border border-[#292929]/10 bg-[#292929] p-3.5 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#FDD835] px-2 py-0.5 text-[10px] font-bold text-[#292929]">
                    UX Engineered
                  </span>
                  <p className="mt-2 font-display text-xs font-semibold text-white">
                    Friction-Free Property Discovery
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/75">
                    Mobile-first filtering, instant trust verification, and 1-tap inquiry funnel.
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[10px]">
                  <span className="text-[#FDD835]">Live Web + GitHub Repo</span>
                  <span className="font-mono text-white/70">2026</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === "ercas-tokens") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#292929] via-[#1f1f1f] to-[#161616] p-4 sm:p-7">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#1a1a1a]/95 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] text-[#B5B5AE]">
            <span className="flex items-center gap-1.5 font-mono text-white">
              <Code2 size={13} className="text-[#FDD835]" /> ercas-tokens.css
            </span>
            <span className="rounded-full bg-[#FDD835]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#FDD835]">
              Figma ↔ Code 1:1
            </span>
          </div>
          <div className={`grid gap-4 p-4 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
            <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#232323] p-3 font-mono text-[11px] text-[#E5E5E0]">
              <p className="text-[#858585]">/* Semantic Surface Tokens */</p>
              <p><span className="text-[#FDD835]">--brand-accent:</span> #FDD835;</p>
              <p><span className="text-[#FDD835]">--checkout-ok:</span> #4ADE80;</p>
              <p><span className="text-[#FDD835]">--ink-primary:</span> #292929;</p>
              <div className="mt-2 flex gap-1.5 pt-1">
                <span className="h-4 w-4 rounded bg-[#FDD835]" />
                <span className="h-4 w-4 rounded bg-[#292929] border border-white/25" />
                <span className="h-4 w-4 rounded bg-[#4ade80]" />
                <span className="h-4 w-4 rounded bg-[#F5F5F2]" />
              </div>
            </div>
            {!compact && (
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#252525] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Instant Checkout</span>
                  <ShieldCheck size={14} className="text-[#4ade80]" />
                </div>
                <div className="my-2.5 space-y-2">
                  <div className="h-7 rounded border border-[#FDD835]/50 bg-[#171717] px-2.5 text-[11px] leading-7 text-white">
                    ₦48,500.00 · Verified Card
                  </div>
                  <div className="h-7 rounded bg-[#FDD835] text-center text-[11px] font-bold leading-7 text-[#292929]">
                    Pay Securely
                  </div>
                </div>
                <p className="text-[10px] text-[#4ade80]">+23% conversion · +48% retention</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === "porters-audit") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFEFEA] via-[#F7F6F1] to-[#ECEAE2] p-4 sm:p-7">
        <div className="w-full max-w-2xl rounded-xl border border-[#E4E4DF] bg-white p-4 shadow-card">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-display font-bold text-[#292929]">
              UX Audit Report · Conversion & Hierarchy
            </span>
            <span className="rounded-full bg-[#FDD835] px-2.5 py-0.5 font-semibold text-[#292929]">
              14 Friction Nodes Resolved
            </span>
          </div>
          <div className={`grid gap-3 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
            <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-800">
                <AlertTriangle size={13} /> Before · Trust & Clarity Gap
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="h-2.5 w-3/4 rounded bg-amber-900/15" />
                <div className="h-2 w-full rounded bg-amber-900/10" />
                <div className="flex gap-2 pt-1">
                  <div className="h-6 w-20 rounded border border-amber-900/15 bg-white" />
                  <div className="h-6 w-20 rounded border border-amber-900/15 bg-white" />
                </div>
                <p className="text-[10px] text-amber-900/80">Competing CTAs + buried proof</p>
              </div>
            </div>
            {!compact && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800">
                  <CheckCircle2 size={13} /> After · Clear Conversion Path
                </div>
                <div className="mt-2.5 space-y-2">
                  <div className="h-2.5 w-4/5 rounded bg-[#292929]/80" />
                  <div className="h-2 w-2/3 rounded bg-[#292929]/25" />
                  <div className="flex items-center gap-2 pt-1">
                    <div className="h-6 rounded bg-[#292929] px-3 text-[10px] font-semibold leading-6 text-[#FDD835]">
                      Primary CTA
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-700">+31% completions</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === "pulseflow-ui") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#292929] via-[#222220] to-[#191918] p-4 sm:p-7">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#1F1F1D] p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-display text-xs font-semibold text-white">
              <Layers size={14} className="text-[#FDD835]" /> PulseFlow Onboarding Primitives
            </span>
            <span className="font-mono text-[10px] text-[#FDD835]">A11y Score: 98</span>
          </div>
          <div className="space-y-2">
            {[
              { step: "1. Connect workspace tokens", done: true },
              { step: "2. Configure keyboard command bar (⌘K)", done: true },
              { step: "3. Invite engineering & QA reviewers", done: false },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#292927] px-3 py-2 text-xs"
              >
                <span className={item.done ? "text-white" : "text-[#A3A39E]"}>{item.step}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    item.done ? "bg-[#FDD835] text-[#292929]" : "bg-white/10 text-white"
                  }`}
                >
                  {item.done ? "Shipped" : "Interactive"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "finbridge-audit") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAE8E1] to-[#F6F5F0] p-4 sm:p-7">
        <div className="w-full max-w-2xl rounded-xl border border-[#E4E4DF] bg-white p-4 shadow-card">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-display font-bold text-[#292929]">Heuristic Audit Matrix · KYB Flow</span>
            <span className="rounded-full bg-[#FDD835] px-2.5 py-0.5 text-[10px] font-bold text-[#292929]">
              19 fields → 3 stages
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-center sm:gap-2">
            {[
              { label: "Visibility", before: "2/5", after: "5/5" },
              { label: "Error Recovery", before: "1/5", after: "5/5" },
              { label: "KYB Completion", before: "46%", after: "90%" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-[#E4E4DF] bg-[#FAF9F5] p-2 sm:p-2.5">
                <p className="truncate text-[9px] text-[#858585] sm:text-[10px]">{m.label}</p>
                <p className="mt-1 text-[11px] font-bold text-[#292929] sm:text-xs">
                  <span className="mr-1 text-[#858585] line-through">{m.before}</span>→ {m.after}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "naijalend-mobile") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#292929] to-[#1B1B19] p-4 sm:p-7">
        <div className="w-56 rounded-2xl border border-white/15 bg-white p-3.5 shadow-2xl">
          <div className="mb-2 flex items-center justify-between text-[10px] text-[#858585]">
            <span className="flex items-center gap-1 font-semibold text-[#292929]">
              <Smartphone size={11} className="text-[#292929]" /> NaijaLend
            </span>
            <span className="rounded bg-[#FDD835] px-1.5 py-0.5 font-mono font-bold text-[#292929]">
              LCP 1.1s
            </span>
          </div>
          <p className="text-[10px] text-[#858585]">Monthly Repayment</p>
          <p className="font-display text-lg font-bold text-[#292929]">₦64,200</p>
          <div className="my-2.5 h-1.5 w-full rounded-full bg-[#EFEFEA]">
            <div className="h-1.5 w-2/3 rounded-full bg-[#FDD835]" />
          </div>
          <div className="rounded-lg bg-[#292929] py-1.5 text-center text-[11px] font-semibold text-[#FDD835]">
            Apply in 2 mins
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFECE4] to-[#FAF8F2] p-4 sm:p-7">
      <div className="w-full max-w-2xl rounded-xl border border-[#E4E4DF] bg-white p-4 shadow-card">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-display font-bold text-[#292929]">
            <Sparkles size={13} className="text-[#292929]" /> CartPulse Checkout Audit
          </span>
          <span className="rounded-full bg-[#FDD835] px-2.5 py-0.5 text-[11px] font-bold text-[#292929]">
            +27% completion
          </span>
        </div>
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-[#E4E4DF] bg-[#FAF9F5] px-3 py-2">
            <span className="text-[#292929]">Upfront shipping & fee disclosure</span>
            <span className="font-semibold text-emerald-700">Fixed</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#E4E4DF] bg-[#FAF9F5] px-3 py-2">
            <span className="text-[#292929]">iOS Safari 44×44px tap targets + autofill</span>
            <span className="font-semibold text-emerald-700">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
