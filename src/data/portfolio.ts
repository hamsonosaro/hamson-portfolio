export type Discipline = "UX Engineering" | "UX Auditing";

export type MockupType =
  | "terka-nong"
  | "ercas-tokens"
  | "porters-audit"
  | "pulseflow-ui"
  | "finbridge-audit"
  | "naijalend-mobile"
  | "cartpulse-audit";

export interface ProjectTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  fontDisplay: string;
  fontBody: string;
  pattern: "terka" | "tokens" | "audit" | "saas" | "fintech" | "mobile" | "commerce";
}

export interface CaseStudy {
  id: string;
  title: string;
  discipline: Discipline;
  role: string;
  year: string;
  client: string;
  featured: boolean;
  isPrimary?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  headlineMetric: string;
  summary: string;
  problem: string;
  execution: string[];
  outcome: string[];
  stack: string[];
  mockupType: MockupType;
  theme: ProjectTheme;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export interface ExplorationItem {
  id: string;
  title: string;
  category: string;
  year: string;
  visual:
    | "token-grid"
    | "friction-heatmap"
    | "contrast-lab"
    | "checkout-flow"
    | "motion-curve"
    | "type-scale"
    | "heuristic-score"
    | "ai-copy"
    | "component-anatomy";
}

export const profile = {
  name: "Hamson Phillips",
  domain: "hamsonphillips.org",
  primaryTitle: "UX Engineer",
  secondaryTitle: "UX Auditor",
  email: "hamsoncares@gmail.com",
  linkedin: "https://www.linkedin.com/in/hamson-phillips",
  github: "https://github.com/hamsonosaro",
  website: "https://hamsonphillips.org",
  location: "Global Remote (Abuja · Queensland teams)",
  previously: "Porters Reserve, Ercas Solution",
  availability: "Open immediately · 3-day notice",
  heroEyebrow: "HELLO, I'M",
  heroHeadline:
    "I engineer interfaces that ship as cleanly as they design—and audit products to turn hesitation into conversion.",
  heroSubline:
    "UX Engineer & UX Auditor with 4+ years building accessible front-end systems, product interfaces, and conversion-focused audits for global remote teams.",
  aboutHeading:
    "Four years of turning complex interfaces and UX friction into clear, high-converting products.",
  aboutParagraphs: [
    "I sit at the intersection of UX engineering and forensic product auditing. Over the past four years working with global remote teams in Queensland and Abuja, I've built design systems, interactive prototypes, and production HTML/CSS/JavaScript interfaces while leading usability audits that uncover why users hesitate and leave.",
    "Whether shipping component libraries from Figma into clean code or auditing landing messaging, information hierarchy, and checkout flows for PMF and revenue growth, my focus is simple: zero handoff drift, measurable clarity, and interfaces that respect every user.",
  ],
};

export const heroStats = [
  { value: "4+", label: "Years\nExperience", icon: "briefcase" as const },
  { value: "+48%", label: "Engagement &\nRetention", icon: "trending" as const },
  { value: "+31%", label: "Conversion\nCompletions", icon: "sparkles" as const },
  { value: "100%", label: "WCAG & Clarity\nFocus", icon: "shield" as const },
];

export const metaStrip = [
  { label: "Role", value: "UX Engineer & UX Auditor" },
  { label: "Based in", value: "Remote · Global Teams" },
  { label: "Previously", value: "Porters Reserve, Ercas Solution" },
  { label: "Availability", value: "Open · 3-day notice period", available: true },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "terka-nong-properties",
    title: "Terka-Nong Properties Hub",
    discipline: "UX Engineering",
    role: "Lead UX Engineer & Full-Stack Builder",
    year: "2026",
    client: "Live Real Estate Platform · Primary Project",
    featured: true,
    isPrimary: true,
    liveUrl: "https://www.terka-nongpropertieshub.com",
    githubUrl: "https://github.com/hamsonosaro/VyceeRulezU-terka-nongs/",
    headlineMetric: "Live production platform · verified listings & lead funnel",
    summary:
      "End-to-end real estate discovery and property inquiry platform engineered with high-clarity property search, mobile-first browsing, and friction-free agent contact journeys.",
    problem:
      "Prospective buyers and renters struggled with cluttered property portals, slow mobile filtering, and opaque contact workflows that created drop-offs before property viewing requests.",
    execution: [
      "Engineered a responsive property marketplace architecture with clean visual hierarchy, fast listing cards, and clear location/price scannability.",
      "Designed trust-first property detail layouts and direct inquiry triggers tuned for high mobile conversion.",
      "Maintained open, structured source architecture on GitHub with modern component modularity and accessible semantic markup.",
    ],
    outcome: [
      "Shipped live production web platform at terka-nongpropertieshub.com across desktop, tablet, and mobile.",
      "Delivered transparent property browsing with direct lead-capture CTAs and sub-second interactive navigation.",
      "Open-source repository maintained at github.com/hamsonosaro/VyceeRulezU-terka-nongs/.",
    ],
    stack: ["React", "TypeScript", "Responsive UI", "UX Architecture", "Conversion UX"],
    mockupType: "terka-nong",
    theme: {
      // Derived from terka-nongpropertieshub.com front page: deep navy brand, clean white, warm gold accent
      primary: "#0B2F6B",
      secondary: "#C89B3C",
      accent: "#E8C97A",
      background: "#F7F8FA",
      text: "#1A2233",
      fontDisplay: "'Plus Jakarta Sans', sans-serif",
      fontBody: "'Inter', sans-serif",
      pattern: "terka",
    },
  },
  {
    id: "ercaspay-system",
    title: "ErcasPay Design System & Checkout",
    discipline: "UX Engineering",
    role: "UX Engineer & Lead Designer",
    year: "2024",
    client: "Ercas Solution (Abuja · Remote)",
    featured: true,
    isPrimary: true,
    headlineMetric: "+48% retention · +23% checkout conversion",
    summary:
      "Unified multi-product UI tokens and mobile-first payment components built from Figma directly into modular HTML, CSS, and JavaScript.",
    problem:
      "Fragmented UI components across merchant dashboards and mobile payment sheets caused inconsistent validation states, slower engineering sprints, and drop-offs at card-entry.",
    execution: [
      "Architected a semantic design token system in Figma mapped 1:1 to CSS custom properties and accessible interactive states.",
      "Engineered responsive mobile-first checkout flows with inline card validation, clear error recovery, and WCAG AA contrast.",
      "Led cross-functional sprint reviews with engineering and stakeholders to streamline component handoff and QA.",
    ],
    outcome: [
      "Boosted user engagement and retention by ~48% across redesigned mobile touchpoints.",
      "Increased completed transaction conversion rates by 23% after shipping the unified checkout flow.",
      "Expanded customer reach by 33% using AI-assisted product microcopy and marketing collateral.",
    ],
    stack: ["Figma", "HTML5 / CSS3", "JavaScript", "Design Tokens", "WCAG AA"],
    mockupType: "ercas-tokens",
    theme: {
      // 2. Luxury • Trust • Sophistication
      primary: "#173F35",
      secondary: "#C6A15B",
      accent: "#E8E1D5",
      background: "#FAF9F6",
      text: "#292D2A",
      fontDisplay: "'Sora', sans-serif",
      fontBody: "'IBM Plex Sans', sans-serif",
      pattern: "tokens",
    },
  },
  {
    id: "porters-reserve-audit",
    title: "Porters Reserve Clarity & Trust Audit",
    discipline: "UX Auditing",
    role: "UX Engineer & UX Auditor",
    year: "2025",
    client: "Porters Reserve (Queensland · Remote)",
    featured: true,
    isPrimary: true,
    headlineMetric: "+31% lead completions · -38% bounce",
    summary:
      "Forensic UX audit and information-architecture overhaul identifying clarity gaps, trust breakers, and conversion bottlenecks across the buyer funnel.",
    problem:
      "Visitors landed with strong intent but hesitated at key decision points due to buried proof, competing CTAs, and unclear value-proposition messaging above the fold.",
    execution: [
      "Conducted a 28-point heuristic, messaging, and visual hierarchy audit across desktop and mobile journeys.",
      "Pinpointed 14 critical friction nodes and trust breakers, ranking each by revenue impact vs. engineering effort.",
      "Translated qualitative user confusion into prototype-ready fixes and production copy/hierarchy updates.",
    ],
    outcome: [
      "Lifted qualified conversion completions by 31% within two iterative release cycles.",
      "Reduced hero bounce rate by 38% via sharper messaging hierarchy and immediate trust signals.",
      "Aligned product roadmap priorities directly around PMF and measurable revenue goals.",
    ],
    stack: ["UX Auditing", "Information Architecture", "Messaging Critique", "Figma", "Prototyping"],
    mockupType: "porters-audit",
    theme: {
      // 3. Security • Stability • Confidence
      primary: "#102A43",
      secondary: "#16A085",
      accent: "#F0B429",
      background: "#F1F5F9",
      text: "#243B53",
      fontDisplay: "'Fraunces', Georgia, serif",
      fontBody: "'DM Sans', sans-serif",
      pattern: "audit",
    },
  },
  {
    id: "pulseflow-workspace",
    title: "PulseFlow SaaS Component Kit",
    discipline: "UX Engineering",
    role: "UX Engineer",
    year: "2025",
    client: "Concept Build · B2B SaaS",
    featured: true,
    headlineMetric: "-41% time-to-value · 98 Accessibility",
    summary:
      "Production-ready onboarding workspace and keyboard-accessible component library engineered with zero handoff gap between Figma and code.",
    problem:
      "Small engineering teams often inherit static Figma screens lacking hover, focus-visible, empty, and error states—forcing guesswork during front-end build.",
    execution: [
      "Engineered interactive state machines for command bars, multi-step onboarding checklists, and accessible dialogs.",
      "Built responsive CSS Grid/Flexbox layouts with fluid typography and reduced-motion fallbacks.",
      "Documented live component props, keyboard shortcuts, and usage guardrails for rapid team adoption.",
    ],
    outcome: [
      "Cut simulated user onboarding time-to-first-value by 41% through progressive disclosure.",
      "Achieved 98/100 accessibility compliance across keyboard navigation and screen-reader landmarks.",
      "Shipped reusable UI primitives with zero visual divergence from Figma specs.",
    ],
    stack: ["HTML / CSS", "JavaScript", "Framer", "Accessibility", "Design Systems"],
    mockupType: "pulseflow-ui",
    theme: {
      // 4. Clean • Calm • Reassuring
      primary: "#087E8B",
      secondary: "#B8E0D2",
      accent: "#FF5A5F",
      background: "#F7FAFC",
      text: "#263238",
      fontDisplay: "'Playfair Display', Georgia, serif",
      fontBody: "'Outfit', sans-serif",
      pattern: "saas",
    },
  },
  {
    id: "finbridge-heuristic-audit",
    title: "FinBridge KYB Onboarding Audit",
    discipline: "UX Auditing",
    role: "Lead UX Auditor",
    year: "2025",
    client: "Concept Audit · B2B Fintech",
    featured: false,
    headlineMetric: "+44% KYB completion · -62% tickets",
    summary:
      "Deep usability and accessibility audit of a 19-field business verification flow losing over half of prospective merchants before activation.",
    problem:
      "Merchants faced an intimidating single-page compliance form with cryptic validation codes, no autosave feedback, and poor mobile tap targets.",
    execution: [
      "Evaluated every step against Nielsen's 10 Usability Heuristics and WCAG 2.2 AA form standards.",
      "Refactored the monolith into a 3-stage progressive checklist with plain-language microcopy and instant file feedback.",
      "Delivered an executive severity matrix pairing annotated screens with quick-win engineering patches.",
    ],
    outcome: [
      "Projected +44% improvement in verified merchant onboarding completions.",
      "Eliminated top 5 recurring document-upload errors causing support escalations.",
    ],
    stack: ["Usability Auditing", "WCAG 2.2", "Heuristic Matrix", "User Flows", "Mural"],
    mockupType: "finbridge-audit",
    theme: {
      primary: "#242124",
      secondary: "#B76E79",
      accent: "#D9C5B2",
      background: "#FFF9F5",
      text: "#594A4E",
      fontDisplay: "'Manrope', sans-serif",
      fontBody: "'Source Sans 3', sans-serif",
      pattern: "fintech",
    },
  },
  {
    id: "naijalend-mobile-portal",
    title: "NaijaLend Responsive Credit Portal",
    discipline: "UX Engineering",
    role: "UX/Web Designer & Front-End",
    year: "2023",
    client: "Concept Build · Consumer Fintech",
    featured: false,
    headlineMetric: "<1.2s mobile load · Clear APR UX",
    summary:
      "Lightweight, high-clarity credit calculator and mobile loan interface engineered for rapid responsiveness on low-bandwidth mobile connections.",
    problem:
      "Borrowers abandoned applications mid-way because repayment totals were hidden behind dense PDFs and heavy unoptimized scripts stalled on 3G.",
    execution: [
      "Designed and coded a real-time interactive loan slider showing exact monthly obligations upfront.",
      "Paired lightweight semantic HTML/CSS with AI-refined plain-English explanations to build borrower trust.",
    ],
    outcome: [
      "Sub-1.2s Largest Contentful Paint on throttled mobile networks.",
      "Transparent repayment breakdown eliminated surprise-fee drop-offs at confirmation.",
    ],
    stack: ["HTML / CSS", "JavaScript", "Responsive Design", "Webflow", "Agentic Copy"],
    mockupType: "naijalend-mobile",
    theme: {
      primary: "#174EA6",
      secondary: "#00A6A6",
      accent: "#FFC857",
      background: "#F5F8FC",
      text: "#283747",
      fontDisplay: "'Space Grotesk', sans-serif",
      fontBody: "'Work Sans', sans-serif",
      pattern: "mobile",
    },
  },
  {
    id: "cartpulse-checkout-audit",
    title: "CartPulse Checkout Friction Teardown",
    discipline: "UX Auditing",
    role: "UX Auditor",
    year: "2024",
    client: "Concept Audit · Direct-to-Consumer",
    featured: false,
    headlineMetric: "+27% checkout completion",
    summary:
      "Mobile checkout and pricing-clarity audit surfacing hidden fee anxiety, weak social proof placement, and broken keyboard/autofill attributes.",
    problem:
      "High cart abandonment on mobile Safari traced back to late shipping-cost reveals, unclear guest-checkout affordances, and missing input autocomplete tokens.",
    execution: [
      "Audited mobile checkout ergonomics, field autofill attributes, and trust-badge timing across 4 checkout screens.",
      "Prioritized 8 zero-risk copy and layout fixes founders could deploy in a single afternoon.",
    ],
    outcome: [
      "Modeled +27% lift from cart view to completed order.",
      "100% mobile tap-target and autocomplete attribute compliance.",
    ],
    stack: ["UX Auditing", "Conversion UX", "Mobile Ergonomics", "Figma", "Usability Testing"],
    mockupType: "cartpulse-audit",
    theme: {
      primary: "#5B3DF5",
      secondary: "#FF6B35",
      accent: "#B8F2E6",
      background: "#FAF7F2",
      text: "#24212B",
      fontDisplay: "'DM Serif Display', Georgia, serif",
      fontBody: "'DM Sans', sans-serif",
      pattern: "commerce",
    },
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Apr 2025 – Mar 2026",
    role: "UX Engineer",
    company: "Porters Reserve",
    location: "Queensland, Australia (Global Remote)",
    summary:
      "Conduct UX audits and engineer clarity-first fixes across websites and product interfaces to eliminate trust breakers and lift conversion.",
    highlights: [
      "Critique messaging and information hierarchy to reduce drop-off and align UX with PMF and revenue goals.",
      "Translate user confusion into prioritized, actionable insights founders and teams ship rapidly.",
    ],
  },
  {
    period: "May 2021 – Feb 2025",
    role: "UX / Web Designer",
    company: "Ercas Solution",
    location: "Abuja, Nigeria (Global Remote)",
    summary:
      "Led end-to-end UX design, mobile interfaces, and iterative product delivery for digital payment and enterprise solutions.",
    highlights: [
      "Designed mobile applications that boosted user engagement and retention by ~48%.",
      "Led team product delivery lifting conversion rates by 23% and customer reach by 33% via AI-powered content workflows.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    period: "2021",
    degree: "Certificate of Completion, UI/UX Design",
    institution: "Dev and Design Bootcamp",
  },
  {
    period: "2017 – 2021",
    degree: "B.Sc. Information Technology",
    institution: "Bluecrest University College, Ghana",
  },
  {
    period: "2015 – 2017",
    degree: "Diploma in Software Engineering",
    institution: "National Institute of Information Technology (NIIT), Nigeria",
  },
];

export const skillGroups = [
  {
    label: "Engineering & Builders",
    description: "Production-grade front-end implementation with clean, accessible, responsive code.",
    items: ["HTML", "CSS", "JavaScript", "React", "Framer", "Webflow", "Bubble", "WordPress"],
  },
  {
    label: "Design & Prototyping",
    description: "From tokens and systems to high-fidelity prototypes that mirror shipped UI.",
    items: ["Figma", "Adobe XD", "Sketch", "Canva", "Agentic Workflows", "Design Systems", "Branding Assets"],
  },
  {
    label: "UX Audit & Research",
    description: "Evidence-based audits that surface friction, clarify messaging, and lift conversion.",
    items: [
      "Usability Auditing",
      "User Research",
      "Information Architecture",
      "Accessibility (WCAG)",
      "Usability Testing",
      "Wireframing",
      "User Personas",
      "Mural",
    ],
  },
];

export const explorations: ExplorationItem[] = [
  { id: "e1", title: "Semantic Token Engine", category: "UX Engineering", year: "2026", visual: "token-grid" },
  { id: "e2", title: "Checkout Friction Map", category: "UX Audit", year: "2025", visual: "friction-heatmap" },
  { id: "e3", title: "WCAG Contrast Matrix", category: "Accessibility", year: "2025", visual: "contrast-lab" },
  { id: "e4", title: "Zero-Drift Checkout", category: "Prototyping", year: "2025", visual: "checkout-flow" },
  { id: "e5", title: "Spring Motion Curves", category: "Micro-Interaction", year: "2024", visual: "motion-curve" },
  { id: "e6", title: "Editorial Type Scale", category: "Systems", year: "2025", visual: "type-scale" },
  { id: "e7", title: "10-Point Heuristic Card", category: "UX Audit", year: "2026", visual: "heuristic-score" },
  { id: "e8", title: "AI Copy Guardrails", category: "Agentic UX", year: "2025", visual: "ai-copy" },
  { id: "e9", title: "Button State Anatomy", category: "UI Spec", year: "2024", visual: "component-anatomy" },
];






