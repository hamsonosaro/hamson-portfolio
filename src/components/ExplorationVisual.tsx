import type { ExplorationItem } from "@/data/portfolio";

export default function ExplorationVisual({ visual }: { visual: ExplorationItem["visual"] }) {
  switch (visual) {
    case "token-grid":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121b2f] to-[#0d111a] p-6">
          <div className="grid grid-cols-3 gap-2.5">
            {["#2b6ff0", "#86b0fa", "#4ade80", "#f59e0b", "#eef0f4", "#1c2029"].map((hex) => (
              <div key={hex} className="flex flex-col items-center rounded-xl border border-white/10 bg-[#12151c] p-2.5">
                <span className="h-8 w-8 rounded-lg shadow-inner" style={{ backgroundColor: hex }} />
                <span className="mt-1.5 font-mono text-[9px] text-[#9aa1ad]">{hex}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "friction-heatmap":
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#231420] via-[#131622] to-[#0d111a] p-6">
          <div className="h-32 w-32 rounded-full bg-rose-500/30 blur-2xl" />
          <div className="absolute flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#12151c]/90 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400 shadow-[0_0_16px_#fb7185]" />
            <span className="font-mono text-[10px] text-white">Drop-off node #04</span>
            <span className="text-[10px] text-[#4ade80]">Resolved · -34% exit</span>
          </div>
        </div>
      );
    case "contrast-lab":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f1726] to-[#11151d] p-6">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black tracking-tight text-white">Aa</span>
            <span className="rounded bg-[#4ade80]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#4ade80]">
              14.2:1 AAA
            </span>
          </div>
          <div className="w-40 space-y-1.5">
            <div className="h-2 rounded-full bg-white/80" />
            <div className="h-2 w-28 rounded-full bg-[#86b0fa]" />
          </div>
        </div>
      );
    case "checkout-flow":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161a29] to-[#0c1018] p-6">
          <div className="w-44 rounded-2xl border border-white/10 bg-[#141926] p-3 shadow-xl">
            <div className="flex justify-between text-[10px] text-[#9aa1ad]">
              <span>Card •••• 4242</span>
              <span className="text-[#4ade80]">Valid</span>
            </div>
            <div className="mt-3 h-7 rounded-lg bg-[#2b6ff0] text-center text-[11px] font-semibold leading-7 text-white">
              Confirm Pay
            </div>
          </div>
        </div>
      );
    case "motion-curve":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131d29] to-[#0d1017] p-6">
          <svg viewBox="0 0 160 100" className="w-40 overflow-visible">
            <path d="M10 85 C 45 85, 40 15, 150 15" fill="none" stroke="#2b6ff0" strokeWidth="3" />
            <circle cx="10" cy="85" r="4" fill="#86b0fa" />
            <circle cx="150" cy="15" r="4" fill="#4ade80" />
            <text x="14" y="24" fill="#9aa1ad" fontSize="8" fontFamily="monospace">
              cubic-bezier(0.22, 1, 0.36, 1)
            </text>
          </svg>
        </div>
      );
    case "type-scale":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1 bg-gradient-to-br from-[#1a1826] to-[#0d1017] px-7">
          <span className="text-2xl font-extrabold tracking-tight text-white">Display 72</span>
          <span className="text-base font-bold text-[#d2d6de]">Heading 24</span>
          <span className="text-xs text-[#9aa1ad]">Body 15 · Line-height 1.6</span>
        </div>
      );
    case "heuristic-score":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121f22] to-[#0c1016] p-6">
          <div className="grid w-44 grid-cols-2 gap-2 text-center font-mono text-[10px]">
            <div className="rounded-lg border border-white/10 bg-[#151b24] p-2 text-[#4ade80]">H1 · 9.6</div>
            <div className="rounded-lg border border-white/10 bg-[#151b24] p-2 text-[#86b0fa]">H4 · 9.2</div>
            <div className="rounded-lg border border-white/10 bg-[#151b24] p-2 text-[#86b0fa]">H7 · 9.4</div>
            <div className="rounded-lg border border-white/10 bg-[#151b24] p-2 text-[#4ade80]">A11y · 98</div>
          </div>
        </div>
      );
    case "ai-copy":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 bg-gradient-to-br from-[#1b162e] to-[#0e111a] px-6">
          <span className="w-fit rounded-full border border-[#86b0fa]/30 bg-[#2b6ff0]/15 px-2.5 py-0.5 text-[10px] text-[#86b0fa]">
            AI Microcopy
          </span>
          <p className="text-xs leading-relaxed text-[#d2d6de]">
            “No hidden fees. Cancel in 2 clicks anytime.”
          </p>
          <span className="text-[10px] text-[#4ade80]">+33% customer reach</span>
        </div>
      );
    case "component-anatomy":
    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131926] to-[#0c0f16] p-6">
          <div className="rounded-xl border border-dashed border-[#2b6ff0]/60 p-3">
            <div className="rounded-full bg-[#2b6ff0] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(43,111,240,0.45)]">
              Focus Ring · 44px
            </div>
          </div>
        </div>
      );
  }
}
