import type { CaseStudy } from "@/data/portfolio";
import { AlertTriangle, CheckCircle2, Code2, Layers, ShieldCheck, Smartphone, Sparkles } from "lucide-react";

interface Props {
  type: CaseStudy["mockupType"];
  compact?: boolean;
}

export default function ProjectMockup({ type, compact = false }: Props) {
  if (type === "ercas-tokens") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1628] via-[#121c33] to-[#1a2b52] p-4 sm:p-8">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#0c101a]/95 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] text-[#9aa1ad]">
            <span className="flex items-center gap-1.5 font-mono text-white">
              <Code2 size={13} className="text-[#2b6ff0]" /> ercas-tokens.css
            </span>
            <span className="rounded-full bg-[#2b6ff0]/20 px-2 py-0.5 text-[10px] font-medium text-[#86b0fa]">
              Figma ↔ Code 1:1
            </span>
          </div>
          <div className={`grid gap-4 p-4 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
            <div className="space-y-2 rounded-lg border border-white/10 bg-[#121726] p-3 font-mono text-[11px] text-[#d2d6de]">
              <p className="text-[#7c828e]">/* Semantic Surface Tokens */</p>
              <p><span className="text-[#86b0fa]">--brand-primary:</span> #2B6FF0;</p>
              <p><span className="text-[#86b0fa]">--checkout-ok:</span> #4ADE80;</p>
              <p><span className="text-[#86b0fa]">--focus-ring:</span> 0 0 0 3px #2B6FF055;</p>
              <div className="mt-2 flex gap-1.5 pt-1">
                <span className="h-4 w-4 rounded bg-[#2b6ff0]" />
                <span className="h-4 w-4 rounded bg-[#86b0fa]" />
                <span className="h-4 w-4 rounded bg-[#4ade80]" />
                <span className="h-4 w-4 rounded border border-white/20 bg-[#12151c]" />
              </div>
            </div>
            {!compact && (
              <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#161c2c] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">Instant Checkout</span>
                  <ShieldCheck size={14} className="text-[#4ade80]" />
                </div>
                <div className="my-2.5 space-y-2">
                  <div className="h-7 rounded border border-[#2b6ff0]/60 bg-[#0b0d12] px-2.5 text-[11px] leading-7 text-white">
                    ₦48,500.00 · Verified Card
                  </div>
                  <div className="h-7 rounded bg-[#2b6ff0] text-center text-[11px] font-semibold leading-7 text-white">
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#121622] via-[#192030] to-[#0d111a] p-4 sm:p-8">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#0f131d] p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-white">UX Audit Report · Conversion & Hierarchy</span>
            <span className="rounded-full bg-[#4ade80]/15 px-2.5 py-0.5 font-medium text-[#4ade80]">
              14 Friction Nodes Resolved
            </span>
          </div>
          <div className={`grid gap-3 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
            <div className="rounded-lg border border-amber-400/30 bg-amber-400/5 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                <AlertTriangle size={13} /> Before · Trust & Clarity Gap
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="h-3 w-3/4 rounded bg-white/15" />
                <div className="h-2.5 w-full rounded bg-white/10" />
                <div className="flex gap-2 pt-1">
                  <div className="h-6 w-20 rounded border border-white/20 bg-white/5" />
                  <div className="h-6 w-20 rounded border border-white/20 bg-white/5" />
                </div>
                <p className="text-[10px] text-amber-200/80">Competing CTAs + buried social proof</p>
              </div>
            </div>
            {!compact && (
              <div className="rounded-lg border border-[#4ade80]/30 bg-[#4ade80]/5 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4ade80]">
                  <CheckCircle2 size={13} /> After · Clear Conversion Path
                </div>
                <div className="mt-2.5 space-y-2">
                  <div className="h-3 w-4/5 rounded bg-white/80" />
                  <div className="h-2.5 w-2/3 rounded bg-white/30" />
                  <div className="flex items-center gap-2 pt-1">
                    <div className="h-6 rounded bg-[#2b6ff0] px-3 text-[10px] font-semibold leading-6 text-white">
                      Primary CTA
                    </div>
                    <span className="text-[10px] text-[#4ade80]">+31% completions</span>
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1630] via-[#131829] to-[#0d1018] p-4 sm:p-8">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#101420] p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Layers size={14} className="text-[#86b0fa]" /> PulseFlow Onboarding Primitives
            </span>
            <span className="font-mono text-[10px] text-[#4ade80]">A11y Score: 98</span>
          </div>
          <div className="space-y-2">
            {[
              { step: "1. Connect workspace tokens", done: true },
              { step: "2. Configure keyboard command bar (⌘K)", done: true },
              { step: "3. Invite engineering & QA reviewers", done: false },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-[#171c2b] px-3 py-2 text-xs"
              >
                <span className={item.done ? "text-white" : "text-[#9aa1ad]"}>{item.step}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    item.done ? "bg-[#4ade80]/15 text-[#4ade80]" : "bg-[#2b6ff0]/20 text-[#86b0fa]"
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f1c24] via-[#121926] to-[#1a1524] p-4 sm:p-8">
        <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#0d121a] p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-white">Heuristic Audit Matrix · KYB Flow</span>
            <span className="rounded bg-rose-500/15 px-2 py-0.5 text-[10px] text-rose-300">
              19 fields → 3 stages
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: "Visibility", before: "2/5", after: "5/5" },
              { label: "Error Recovery", before: "1/5", after: "5/5" },
              { label: "KYB Completion", before: "46%", after: "90%" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-white/10 bg-[#151b28] p-2.5">
                <p className="text-[10px] text-[#9aa1ad]">{m.label}</p>
                <p className="mt-1 text-xs font-semibold text-[#4ade80]">
                  <span className="mr-1 text-[#7c828e] line-through">{m.before}</span> → {m.after}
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
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#121e2b] via-[#131823] to-[#1e1a29] p-4 sm:p-8">
        <div className="flex items-center gap-4">
          <div className="w-56 rounded-2xl border border-white/15 bg-[#0f141e] p-3.5 shadow-2xl">
            <div className="mb-2 flex items-center justify-between text-[10px] text-[#9aa1ad]">
              <span className="flex items-center gap-1 text-white font-semibold">
                <Smartphone size={11} className="text-[#2b6ff0]" /> NaijaLend
              </span>
              <span className="text-[#4ade80]">LCP 1.1s</span>
            </div>
            <p className="text-[10px] text-[#9aa1ad]">Monthly Repayment</p>
            <p className="text-lg font-bold text-white">₦64,200</p>
            <div className="my-2.5 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-1.5 w-2/3 rounded-full bg-[#2b6ff0]" />
            </div>
            <div className="rounded-lg bg-[#2b6ff0] py-1.5 text-center text-[11px] font-semibold text-white">
              Apply in 2 mins
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#231727] via-[#151824] to-[#0e131f] p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#10141f] p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-white">
            <Sparkles size={13} className="text-[#86b0fa]" /> CartPulse Checkout Audit
          </span>
          <span className="text-[11px] text-[#4ade80]">+27% order completion</span>
        </div>
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#161c2b] px-3 py-2">
            <span className="text-[#d2d6de]">Upfront shipping & fee disclosure</span>
            <span className="text-[#4ade80]">Fixed</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#161c2b] px-3 py-2">
            <span className="text-[#d2d6de]">iOS Safari 44×44px tap targets + autofill</span>
            <span className="text-[#4ade80]">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
