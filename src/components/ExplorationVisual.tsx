import type { ExplorationItem } from "@/data/portfolio";

export default function ExplorationVisual({ visual }: { visual: ExplorationItem["visual"] }) {
  switch (visual) {
    case "token-grid":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5F5F2] to-[#ECEAE2] p-6">
          <div className="grid grid-cols-3 gap-2.5">
            {["#FDD835", "#292929", "#858585", "#F5F5F2", "#FFFFFF", "#4ADE80"].map((hex) => (
              <div key={hex} className="flex flex-col items-center rounded-xl border border-[#E4E4DF] bg-white p-2.5 shadow-sm">
                <span className="h-8 w-8 rounded-lg border border-black/10" style={{ backgroundColor: hex }} />
                <span className="mt-1.5 font-mono text-[9px] text-[#292929]">{hex}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case "friction-heatmap":
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#292929] via-[#222220] to-[#171716] p-6">
          <div className="h-32 w-32 rounded-full bg-[#FDD835]/30 blur-2xl" />
          <div className="absolute flex flex-col items-center gap-2 rounded-xl border border-white/15 bg-[#1F1F1D]/95 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FDD835] shadow-[0_0_16px_#FDD835]" />
            <span className="font-mono text-[10px] text-white">Drop-off node #04</span>
            <span className="text-[10px] font-semibold text-[#FDD835]">Resolved · -34% exit</span>
          </div>
        </div>
      );
    case "contrast-lab":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FFF9D6] to-[#F5F5F2] p-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-4xl font-bold tracking-tight text-[#292929]">Aa</span>
            <span className="rounded-full bg-[#292929] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FDD835]">
              14.2:1 AAA
            </span>
          </div>
          <div className="w-40 space-y-1.5">
            <div className="h-2 rounded-full bg-[#292929]" />
            <div className="h-2 w-28 rounded-full bg-[#FDD835]" />
          </div>
        </div>
      );
    case "checkout-flow":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0EFEA] to-[#E6E4DC] p-6">
          <div className="w-44 rounded-2xl border border-[#E4E4DF] bg-white p-3.5 shadow-card">
            <div className="flex justify-between text-[10px] text-[#858585]">
              <span>Card •••• 4242</span>
              <span className="font-semibold text-emerald-700">Valid</span>
            </div>
            <div className="mt-3 h-7 rounded-lg bg-[#FDD835] text-center text-[11px] font-bold leading-7 text-[#292929]">
              Confirm Pay
            </div>
          </div>
        </div>
      );
    case "motion-curve":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#292929] to-[#181817] p-6">
          <svg viewBox="0 0 160 100" className="w-40 overflow-visible">
            <path d="M10 85 C 45 85, 40 15, 150 15" fill="none" stroke="#FDD835" strokeWidth="3" />
            <circle cx="10" cy="85" r="4" fill="#FFFFFF" />
            <circle cx="150" cy="15" r="4" fill="#FDD835" />
            <text x="10" y="24" fill="#B5B5AE" fontSize="8" fontFamily="monospace">
              cubic-bezier(0.22, 1, 0.36, 1)
            </text>
          </svg>
        </div>
      );
    case "type-scale":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1 bg-gradient-to-br from-[#FAF9F5] to-[#EFECE4] px-7">
          <span className="font-display text-2xl font-bold tracking-tight text-[#292929]">Space Grotesk 64</span>
          <span className="font-display text-base font-semibold text-[#292929]/80">Heading 28</span>
          <span className="text-xs text-[#858585]">Inter Body 18 · Line-height 1.65</span>
        </div>
      );
    case "heuristic-score":
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5F5F2] to-[#ECEAE2] p-6">
          <div className="grid w-44 grid-cols-2 gap-2 text-center font-mono text-[10px]">
            <div className="rounded-lg border border-[#E4E4DF] bg-white p-2 font-semibold text-[#292929]">H1 · 9.6</div>
            <div className="rounded-lg border border-[#E4E4DF] bg-[#FDD835] p-2 font-bold text-[#292929]">H4 · 9.2</div>
            <div className="rounded-lg border border-[#E4E4DF] bg-white p-2 font-semibold text-[#292929]">H7 · 9.4</div>
            <div className="rounded-lg border border-[#E4E4DF] bg-[#292929] p-2 font-semibold text-[#FDD835]">A11y · 98</div>
          </div>
        </div>
      );
    case "ai-copy":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 bg-gradient-to-br from-[#292929] to-[#1C1C1A] px-6">
          <span className="w-fit rounded-full bg-[#FDD835] px-2.5 py-0.5 text-[10px] font-bold text-[#292929]">
            AI Microcopy
          </span>
          <p className="text-xs leading-relaxed text-white">
            “No hidden fees. Cancel in 2 clicks anytime.”
          </p>
          <span className="text-[10px] text-[#FDD835]">+33% customer reach</span>
        </div>
      );
    case "component-anatomy":
    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FFF8D6] to-[#F3F2EC] p-6">
          <div className="rounded-xl border border-dashed border-[#292929]/40 p-3">
            <div className="rounded-full bg-[#FDD835] px-5 py-2 text-xs font-bold text-[#292929] shadow-glow">
              Focus Ring · 44px
            </div>
          </div>
        </div>
      );
  }
}
