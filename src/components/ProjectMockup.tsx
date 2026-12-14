import type { CaseStudy } from "@/data/portfolio";

interface Props {
  study: CaseStudy;
  compact?: boolean;
}

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function ProjectMockup({ study, compact = false }: Props) {
  const t = study.theme;
  const d = t.fontDisplay;
  const b = t.fontBody;

  // Shared frame
  const frame = (content: React.ReactNode, bg?: string) => (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-4 sm:p-7"
      style={{ background: bg ?? t.background, color: t.text, fontFamily: b }}
    >
      {content}
    </div>
  );

  if (study.mockupType === "terka-nong") {
    // Real-estate hero modeled after terka-nongpropertieshub.com front page (navy brand, clean search-led hero)
    return frame(
      <div className="relative h-full w-full overflow-hidden rounded-2xl border shadow-xl" style={{ borderColor: hexToRgba(t.primary, 0.12), background: "#FFFFFF" }}>
        <div className="flex items-center justify-between px-4 py-2.5" style={{ background: t.primary }}>
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white/15">
              <div className="h-2.5 w-2.5 rounded-sm" style={{ background: t.secondary }} />
            </div>
            <span style={{ fontFamily: d, color: "#FFFFFF", fontSize: compact ? 11 : 13, fontWeight: 800, letterSpacing: "-0.01em" }}>Terka-Nongs</span>
          </div>
          {!compact && (
            <div className="hidden gap-4 sm:flex" style={{ color: hexToRgba("#FFFFFF", 0.78), fontSize: 10, fontWeight: 500 }}>
              <span>Buy</span><span>Sell</span><span>Invest</span><span>JV Land</span>
            </div>
          )}
          <span className="rounded-full px-2.5 py-1 text-[9px] font-bold" style={{ background: t.secondary, color: "#1A2233" }}>Talk to us</span>
        </div>
        <div className="grid h-[calc(100%-42px)] grid-cols-1 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-5 py-4 sm:px-7">
            <p className="text-[9px] font-bold uppercase tracking-[0.22em]" style={{ color: t.secondary }}>Real Estate · Development · Investment</p>
            <h3 className="mt-2 leading-[1.08]" style={{ fontFamily: d, color: t.primary, fontSize: compact ? 19 : 28, fontWeight: 800, letterSpacing: "-0.02em" }}>
              Your Trusted Partner<br /><span style={{ color: hexToRgba(t.primary, 0.55) }}>in Property.</span>
            </h3>
            {!compact && <p className="mt-2.5 max-w-[240px] text-[10px] leading-relaxed" style={{ color: hexToRgba(t.text, 0.7) }}>Buy, sell and invest in verified properties across Nigeria with expert guidance.</p>}
            {!compact && (
              <div className="mt-3 flex items-center gap-1 rounded-lg border p-1.5" style={{ borderColor: hexToRgba(t.primary,0.12), background: t.background }}>
                <span className="flex-1 px-2 text-[9px]" style={{ color: hexToRgba(t.text,0.45) }}>Search location, property...</span>
                <span className="rounded-md px-2.5 py-1.5 text-[9px] font-bold text-white" style={{ background: t.primary }}>Search</span>
              </div>
            )}
            <div className="mt-3 flex items-center gap-3">
              <span className="rounded-md px-3 py-1.5 text-[10px] font-bold text-white" style={{ background: t.primary }}>Explore Properties</span>
              {!compact && <span className="text-[10px] font-semibold" style={{ color: t.primary }}>View listings →</span>}
            </div>
          </div>
          <div className="relative hidden sm:block" style={{ background: hexToRgba(t.primary, 0.05) }}>
            <div className="absolute inset-3 overflow-hidden rounded-xl" style={{ background: `linear-gradient(160deg, ${hexToRgba(t.primary,0.18)}, ${hexToRgba(t.primary,0.45)})` }}>
              <div className="absolute inset-x-0 top-0 h-full" style={{ background: `linear-gradient(180deg, transparent 30%, ${hexToRgba(t.primary,0.75)} 100%)` }} />
              <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white p-3 shadow-lg" style={{ color: t.text }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: t.secondary }}>Featured Property</p>
                    <p className="mt-0.5 text-[11px] font-extrabold" style={{ fontFamily: d, color: t.primary }}>Luxury 4-Bed Terrace</p>
                    <p className="text-[9px]" style={{ color: hexToRgba(t.text,0.6) }}>Lekki Phase 1, Lagos</p>
                  </div>
                  <span className="rounded px-1.5 py-0.5 text-[7px] font-extrabold" style={{ background: hexToRgba(t.secondary,0.18), color: "#8A6420" }}>VERIFIED</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[12px] font-extrabold" style={{ color: t.primary }}>₦120,000,000</span>
                  <span className="text-[9px] font-semibold" style={{ color: t.primary }}>View details →</span>
                </div>
              </div>
              <div className="absolute left-3 top-3 flex gap-1.5">
                <span className="rounded-full bg-white/95 px-2 py-1 text-[7px] font-bold" style={{ color: t.primary }}>Buy</span>
                <span className="rounded-full bg-white/20 px-2 py-1 text-[7px] font-semibold text-white">Rent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    , `linear-gradient(135deg, ${hexToRgba(t.primary,0.12)} 0%, ${t.background} 55%, ${hexToRgba(t.secondary,0.16)} 100%)`);
  }

  if (study.mockupType === "ercas-tokens") {
    return frame(
      <div className="grid h-full w-full gap-3 rounded-2xl border p-4 shadow-xl sm:grid-cols-[1.1fr_0.9fr]" style={{ borderColor: hexToRgba(t.primary,0.12), background: t.background }}>
        <div className="rounded-xl p-4" style={{ background: t.primary, color: "#F1F5F9" }}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px]" style={{ color: t.secondary }}>tokens.css</span>
            <span className="rounded px-2 py-0.5 text-[9px] font-bold" style={{ background: t.accent, color: t.primary }}>WCAG AA</span>
          </div>
          <div className="mt-4 space-y-2 font-mono" style={{ fontSize: compact ? 10 : 12 }}>
            <p><span style={{ color: t.secondary }}>--color-primary:</span> {t.primary};</p>
            <p><span style={{ color: t.secondary }}>--color-accent:</span> {t.accent};</p>
            <p><span style={{ color: t.secondary }}>--radius-card:</span> 12px;</p>
            {!compact && <p><span style={{ color: t.secondary }}>--focus-ring:</span> 0 0 0 3px {t.secondary};</p>}
          </div>
          <div className="mt-4 flex gap-2">
            {[t.primary, t.secondary, t.accent, "#F1F5F9"].map((c) => (
              <span key={c} className="h-6 w-6 rounded-md border border-white/20" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl border p-4" style={{ borderColor: hexToRgba(t.primary,0.12), background: "#fff" }}>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: t.secondary }}>Checkout component</p>
            <p className="mt-2" style={{ fontFamily: d, fontSize: compact ? 16 : 22, fontWeight: 700, color: t.primary }}>Pay securely</p>
          </div>
          <div className="space-y-2">
            <div className="rounded-md border px-3 py-2 text-[10px]" style={{ borderColor: hexToRgba(t.primary,0.2), color: t.text }}>Card number · •••• 4242</div>
            <div className="rounded-md px-3 py-2 text-center text-[10px] font-bold text-white" style={{ background: t.secondary }}>Complete payment →</div>
          </div>
          {!compact && <p className="text-[9px] font-semibold" style={{ color: t.secondary }}>✓ +23% checkout conversion</p>}
        </div>
      </div>
    , `linear-gradient(145deg, ${hexToRgba(t.primary,0.10)} 0%, ${t.background} 55%, ${hexToRgba(t.secondary,0.12)} 100%)`);
  }

  if (study.mockupType === "porters-audit") {
    return frame(
      <div className="h-full w-full rounded-2xl border p-4 shadow-xl" style={{ borderColor: hexToRgba(t.primary,0.15), background: "#fff" }}>
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: hexToRgba(t.primary,0.12) }}>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.primary }}>UX Audit Scorecard</p>
            <p style={{ fontFamily: d, fontSize: compact ? 18 : 24, color: t.text }}>Porters Reserve</p>
          </div>
          <div className="rounded-full px-3 py-1 text-[10px] font-bold" style={{ background: hexToRgba(t.accent,0.12), color: t.accent }}>14 issues found</div>
        </div>
        <div className={`mt-3 grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>
          <div className="rounded-xl p-3" style={{ background: hexToRgba(t.accent,0.08) }}>
            <p className="text-[10px] font-bold" style={{ color: t.accent }}>Before</p>
            <div className="mt-2 space-y-1.5">
              <div className="h-2.5 w-full rounded" style={{ background: hexToRgba(t.text,0.12) }} />
              <div className="h-2.5 w-4/5 rounded" style={{ background: hexToRgba(t.text,0.08) }} />
              <div className="mt-2 flex gap-1.5"><span className="h-5 w-16 rounded border" style={{ borderColor: hexToRgba(t.text,0.2) }} /><span className="h-5 w-16 rounded border" style={{ borderColor: hexToRgba(t.text,0.2) }} /></div>
            </div>
            <p className="mt-2 text-[9px]" style={{ color: t.text }}>Competing CTAs · buried proof</p>
          </div>
          {!compact && (
            <div className="rounded-xl p-3" style={{ background: hexToRgba(t.primary,0.08) }}>
              <p className="text-[10px] font-bold" style={{ color: t.primary }}>After</p>
              <div className="mt-2 space-y-1.5">
                <div className="h-2.5 w-full rounded" style={{ background: hexToRgba(t.primary,0.35) }} />
                <div className="h-2.5 w-2/3 rounded" style={{ background: hexToRgba(t.primary,0.18) }} />
                <div className="mt-2"><span className="inline-block rounded px-3 py-1 text-[9px] font-bold text-white" style={{ background: t.primary }}>Get a quote</span></div>
              </div>
              <p className="mt-2 text-[9px] font-semibold" style={{ color: t.primary }}>+31% lead completions</p>
            </div>
          )}
        </div>
      </div>
    , `linear-gradient(180deg, ${t.background} 0%, ${hexToRgba(t.secondary,0.35)} 100%)`);
  }

  if (study.mockupType === "pulseflow-ui") {
    return frame(
      <div className="h-full w-full overflow-hidden rounded-2xl border shadow-xl" style={{ borderColor: hexToRgba(t.primary,0.12), background: "#fff" }}>
        <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: hexToRgba(t.primary,0.1), background: hexToRgba(t.secondary,0.12) }}>
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.secondary }} />
          <span style={{ fontFamily: d, fontSize: 14, color: t.primary }}>PulseFlow</span>
          <span className="ml-auto rounded-full px-2 py-0.5 text-[8px] font-semibold" style={{ background: t.primary, color: t.background }}>Component Kit</span>
        </div>
        <div className="grid h-[calc(100%-42px)] gap-0 sm:grid-cols-[150px_1fr]">
          {!compact && (
            <div className="hidden border-r p-3 sm:block" style={{ borderColor: hexToRgba(t.primary,0.08), background: hexToRgba(t.background,0.8) }}>
              {["Dashboard", "Onboarding", "Components", "Settings"].map((item, i) => (
                <div key={item} className="mb-1 rounded-md px-2.5 py-1.5 text-[10px]" style={{ background: i === 1 ? hexToRgba(t.primary,0.08) : "transparent", color: i === 1 ? t.primary : hexToRgba(t.text,0.6), fontWeight: i === 1 ? 700 : 500 }}>{item}</div>
              ))}
            </div>
          )}
          <div className="p-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.secondary }}>Onboarding checklist</p>
            <p className="mt-1" style={{ fontFamily: d, fontSize: compact ? 17 : 22, color: t.primary }}>Set up your workspace</p>
            <div className="mt-3 space-y-2">
              {["Connect your workspace", "Invite your team", "Ship your first flow"].map((s, i) => (
                <div key={s} className="flex items-center justify-between rounded-lg border px-3 py-2" style={{ borderColor: hexToRgba(t.primary,0.1) }}>
                  <span className="text-[10px]" style={{ color: t.text }}>{s}</span>
                  <span className="text-[9px] font-bold" style={{ color: i < 2 ? t.secondary : hexToRgba(t.text,0.4) }}>{i < 2 ? "Done" : "Next"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    , `linear-gradient(135deg, ${hexToRgba(t.primary,0.06)} 0%, ${t.background} 55%, ${hexToRgba(t.secondary,0.18)} 100%)`);
  }

  if (study.mockupType === "finbridge-audit") {
    return frame(
      <div className="h-full w-full rounded-2xl border p-4 shadow-xl" style={{ borderColor: hexToRgba(t.primary,0.12), background: "#fff" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.secondary }}>KYB Verification</p>
            <p style={{ fontFamily: d, fontSize: compact ? 18 : 24, fontWeight: 800, color: t.primary }}>Get your business verified</p>
          </div>
          {!compact && <span className="rounded-lg px-3 py-1.5 text-[10px] font-bold" style={{ background: hexToRgba(t.accent,0.25), color: "#8A5A00" }}>Step 2 of 3</span>}
        </div>
        <div className="mt-4 flex gap-2">
          {[1,2,3].map((n) => (
            <div key={n} className="h-1.5 flex-1 rounded-full" style={{ background: n <= 2 ? t.primary : hexToRgba(t.primary,0.12) }} />
          ))}
        </div>
        <div className={`mt-4 grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
          {[{l:"Business name",v:"Acme Trading Ltd"},{l:"RC number",v:"RC-204891"},{l:"Director ID",v:"Upload complete ✓"}].map((f, i) => (
            <div key={f.l} className="rounded-lg border p-2.5" style={{ borderColor: i===2 ? hexToRgba(t.secondary,0.5) : hexToRgba(t.primary,0.12), background: i===2 ? hexToRgba(t.secondary,0.06) : t.background }}>
              <p className="text-[8px] font-semibold uppercase tracking-wide" style={{ color: hexToRgba(t.text,0.6) }}>{f.l}</p>
              <p className="mt-1 text-[10px] font-semibold" style={{ color: i===2 ? t.secondary : t.text }}>{f.v}</p>
            </div>
          ))}
        </div>
        {!compact && <div className="mt-4 flex items-center justify-between"><span className="text-[10px]" style={{ color: hexToRgba(t.text,0.6) }}>Saved automatically</span><span className="rounded-md px-4 py-2 text-[10px] font-bold text-white" style={{ background: t.primary }}>Continue →</span></div>}
      </div>
    , `linear-gradient(160deg, ${hexToRgba(t.primary,0.10)} 0%, ${t.background} 55%, ${hexToRgba(t.accent,0.20)} 100%)`);
  }

  if (study.mockupType === "naijalend-mobile") {
    return frame(
      <div className="flex h-full w-full items-center justify-center gap-5">
        <div className="w-[210px] rounded-[28px] border-[6px] p-4 shadow-2xl" style={{ borderColor: t.primary, background: t.background }}>
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full" style={{ background: hexToRgba(t.primary,0.2) }} />
          <p className="text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: t.secondary }}>NaijaLend</p>
          <p className="mt-2" style={{ fontFamily: d, fontSize: compact ? 22 : 28, lineHeight: 1.05, color: t.primary }}>Borrow.<br/>Breathe.</p>
          <div className="mt-4 rounded-2xl p-3" style={{ background: "#fff", border: `1px solid ${hexToRgba(t.primary,0.1)}` }}>
            <p className="text-[9px]" style={{ color: hexToRgba(t.text,0.6) }}>Monthly repayment</p>
            <p style={{ fontFamily: d, fontSize: 24, color: t.primary }}>₦64,200</p>
            <div className="mt-2 h-2 rounded-full" style={{ background: hexToRgba(t.primary,0.1) }}>
              <div className="h-2 w-2/3 rounded-full" style={{ background: `linear-gradient(90deg, ${t.primary}, ${t.secondary})` }} />
            </div>
          </div>
          <div className="mt-3 rounded-xl py-2.5 text-center text-[11px] font-bold text-white" style={{ background: t.primary }}>Apply in 2 minutes</div>
          <p className="mt-2 text-center text-[8px]" style={{ color: hexToRgba(t.text,0.55) }}>No hidden fees · Clear APR</p>
        </div>
        {!compact && (
          <div className="hidden w-40 sm:block">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.secondary }}>Why it converts</p>
            {["Instant clarity", "Thumb-friendly", "<1.2s load"].map((x) => (
              <div key={x} className="mt-2 flex items-center gap-2 text-[11px]" style={{ color: t.text }}>
                <span className="h-5 w-5 rounded-full text-center text-[10px] font-bold leading-5" style={{ background: hexToRgba(t.secondary,0.2), color: t.secondary }}>✓</span>{x}
              </div>
            ))}
          </div>
        )}
      </div>
    , `linear-gradient(160deg, ${hexToRgba(t.accent,0.55)} 0%, ${t.background} 45%, ${hexToRgba(t.primary,0.12)} 100%)`);
  }

  // cartpulse-audit
  return frame(
    <div className="h-full w-full rounded-2xl border p-4 shadow-xl" style={{ borderColor: hexToRgba(t.primary,0.12), background: "#fff" }}>
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: hexToRgba(t.primary,0.1) }}>
        <p style={{ fontFamily: d, fontSize: compact ? 18 : 24, color: t.primary }}>Your cart</p>
        <span className="rounded-full px-2.5 py-1 text-[9px] font-bold" style={{ background: hexToRgba(t.secondary,0.15), color: t.secondary }}>2 items</span>
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          { label: "Everyday Tote", price: "₦24,000", note: "In stock" },
          { label: "Shipping", price: "Free", note: "Shown upfront ✓" },
        ].map((row, i) => (
          <div key={row.label} className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: i === 1 ? hexToRgba(t.accent,0.18) : hexToRgba(t.primary,0.04) }}>
            <div>
              <p className="text-[11px] font-semibold" style={{ color: t.text }}>{row.label}</p>
              <p className="text-[9px]" style={{ color: i === 1 ? t.primary : hexToRgba(t.text,0.55) }}>{row.note}</p>
            </div>
            <span className="text-[11px] font-bold" style={{ color: t.primary }}>{row.price}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px]" style={{ color: hexToRgba(t.text,0.6) }}>Total <strong style={{ color: t.text }}>₦24,000</strong></span>
        <span className="rounded-md px-4 py-2 text-[10px] font-bold text-white" style={{ background: t.primary }}>Checkout securely</span>
      </div>
    </div>
  , `linear-gradient(160deg, ${t.background} 0%, ${hexToRgba(t.secondary,0.18)} 55%, ${hexToRgba(t.accent,0.35)} 100%)`);
}

