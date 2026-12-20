export const site = {
  name: "Flying Promotion",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://almosthuman.tech",
  email: "office@almosthuman.tech",
  title: "Flying Promotion — Product Design, Software & AI Studio",
  description:
    "Senior product studio for founders and growing teams. Strategy, design, and AI-native engineering in one team—fixed pricing, full code ownership, reply in 24h.",
  tagline: "Ship fast. Stay human.",
};

export const nav = [
  { label: "Services", href: "#deliverables" },
  { label: "Solutions", href: "#channel-craft" },
  { label: "Work", href: "#marketing-media" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#start-project" },
];

export const proofPoints = [
  { value: "60+ clients", label: "Startups, scaleups & enterprise" },
  { value: "50+ shipped", label: "Products, AI agents & growth systems" },
  { value: "20+ years", label: "Hands-on senior founders" },
];

export const marqueeItems = [
  "Strategic Design",
  "Software & AI",
  "Fractional CPO & CTO",
  "Business Consulting",
  "Fixed-Price Sprints",
  "Own Your Code",
];

export const typewriterPhrases = [
  "Strategic Design",
  "Software & AI",
  "Fractional CPO & CTO",
  "Business Consulting",
  "Own Your Code",
];

export type CliLine = { cls: string; text: string };

export const cliViews: Record<"laws" | "ship" | "status", CliLine[]> = {
  laws: [
    { cls: "text-light-on-primary-container", text: "❯ Flying Promotion new --client northwind" },
    { cls: "opacity-85", text: "✓ repo created · owner: northwind" },
    { cls: "opacity-85", text: "✓ design system linked" },
    { cls: "text-light-on-primary-container pt-gutter-xs", text: "❯ cat laws.ts" },
    { cls: "opacity-90", text: "01 test before you build · gate: go | no-go" },
    { cls: "opacity-90", text: "02 the code is yours · owner: client" },
    { cls: "opacity-90", text: "03 stay human · ai: routine · people: decisions" },
    { cls: "text-light-on-primary-container pt-gutter-xs", text: "❯ npm test" },
    { cls: "text-light-secondary", text: "PASS laws.test.ts · 3 passed" },
  ],
  ship: [
    { cls: "text-light-on-primary-container", text: "❯ Flying Promotion ship --stage build" },
    { cls: "opacity-85", text: "▸ compiling ......... done" },
    { cls: "opacity-85", text: "▸ running evals ..... 98% passed" },
    { cls: "opacity-85", text: "▸ security scan ..... 0 issues" },
    { cls: "opacity-85", text: "▸ deploying to staging…" },
    { cls: "text-light-secondary pt-gutter-xs", text: "✓ live at staging.northwind.app" },
    { cls: "opacity-80", text: "✓ working demo ready for Friday review" },
  ],
  status: [
    { cls: "text-light-on-primary-container", text: "❯ Flying Promotion status" },
    { cls: "opacity-90", text: "stage → 05 build · sprint 3 of 6" },
    { cls: "opacity-90", text: "next demo → friday" },
    { cls: "opacity-90", text: "owner → you (client repository)" },
    { cls: "opacity-90", text: "team → senior · hands-on" },
    { cls: "text-light-secondary pt-gutter-xs", text: "mood → still human" },
  ],
};

export type Deliverable = {
  key: "design" | "software" | "leadership" | "business";
  tabTitle: string;
  tabSub: string;
  title: string;
  cadence: string;
  summary: string;
  outputs: string[];
  channel: string;
  image: string;
  scopeLabel: string;
};

export const deliverables: Deliverable[] = [
  {
    key: "design",
    tabTitle: "01/04 Strategic design",
    tabSub: "Strategy · UX · Brand & web",
    title: "Strategic design",
    cadence: "01 / 04",
    summary: "Decide what is worth building—and make it feel right across brand, web, and product.",
    outputs: ["Product strategy & vision sprints", "UX, design systems & CRO", "Brand, website & growth assets"],
    channel: "Outcome: One story across brand, web & product",
    image: "/images/image_2.png",
    scopeLabel: "Strategic design",
  },
  {
    key: "software",
    tabTitle: "02/04 Software development",
    tabSub: "Web & mobile · AI agents · Cloud",
    title: "Software development",
    cadence: "02 / 04",
    summary: "Clean, tested, documented code living in your repository from day one.",
    outputs: ["Web, mobile & internal tools", "AI agents & workflow automation", "Data, cloud & modernisation"],
    channel: "Outcome: 100% code ownership in your repo",
    image: "/images/image_6.png",
    scopeLabel: "Software & AI",
  },
  {
    key: "leadership",
    tabTitle: "03/04 Leadership & delivery",
    tabSub: "Fractional CPO & CTO · AI adoption",
    title: "Leadership & delivery",
    cadence: "03 / 04",
    summary: "Senior guidance that keeps work shipping—without hiring overhead.",
    outputs: ["Fractional CPO & CTO", "Weekly delivery & Friday demos", "AI adoption & tech due diligence"],
    channel: "Outcome: Senior judgement beside your team",
    image: "/images/image_5.png",
    scopeLabel: "Leadership & delivery",
  },
  {
    key: "business",
    tabTitle: "04/04 Business consulting",
    tabSub: "Vision · Strategy · Growth",
    title: "Business consulting",
    cadence: "04 / 04",
    summary: "Where to play, how to price, and how to win—before writing a line of code.",
    outputs: ["Vision & opportunity mapping", "Startup validation sprints", "Launch strategy & measurable growth"],
    channel: "Outcome: Evidence-backed go / no-go clarity",
    image: "/images/image_1.png",
    scopeLabel: "Business consulting",
  },
];

export type Stage = {
  chip: string;
  badge: string;
  title: string;
  desc: string;
  tags: string[];
  cli: [string, string, string];
};

export const stages: Stage[] = [
  {
    chip: "01. Signal",
    badge: "[ Solutions · Signal stage ]",
    title: "Find the problems worth solving.",
    desc: "We audit your market, users, and numbers to show where the value is.",
    tags: ["Opportunity mapping", "SaaS & tech audit"],
    cli: [
      "[01 signal] scanning market… route → new | product | tools",
      "✓ 3 problems worth solving · riskiest assumptions named",
      "◆ gate: ready for vision & 90-day plan",
    ],
  },
  {
    chip: "02. Ideate",
    badge: "[ Solutions · Idea stage ]",
    title: "Turn a conviction into a plan.",
    desc: "Business vision, model, and strategy so you start structured, not hopeful.",
    tags: ["Startup kick-off", "Business model & 90-day plan"],
    cli: [
      "[02 idea] business.vision() business.model()",
      "✓ strategy · risks · 90-day execution plan locked",
      "◆ gate: ready for 5-day validation sprint",
    ],
  },
  {
    chip: "03. Validate",
    badge: "[ Solutions · Validation stage ]",
    title: "Prove it before you build it.",
    desc: "A clickable prototype and real user tests tell you: go, pivot, or stop.",
    tags: ["5-day vision sprint", "Prototype & user tests"],
    cli: [
      "[03 validation] vision.sprint(days: 5)",
      "✓ 12 user interviews · prototype tested · cost estimated",
      "◆ gate: go",
    ],
  },
  {
    chip: "04. Shape",
    badge: "[ Solutions · Shape stage ]",
    title: "One story, from brand to product.",
    desc: "Brand, website, product UX, and the design system behind them.",
    tags: ["Brand identity", "UX & shared design system"],
    cli: [
      "[04 shape] brand.identity() design.system(shared: true)",
      "✓ one story across web + product",
      "◆ gate: design tokens & components ready",
    ],
  },
  {
    chip: "05. Build",
    badge: "[ Solutions · Build stage ]",
    title: "Build it properly, from line one.",
    desc: "MVP, full product, or custom AI software—shipped weekly with tests and security.",
    tags: ["MVP & web app", "AI agents & automation"],
    cli: [
      "[05 build] shipping weekly… demo(every: friday)",
      "✓ v0.1 → v1.0 · tests · security · docs",
      "◆ gate: deployed to client repository",
    ],
  },
  {
    chip: "06. Run",
    badge: "[ Solutions · Run stage ]",
    title: "Keep it fast, safe, and yours.",
    desc: "Release, monitoring, and maintenance so users get a reliable product every day.",
    tags: ["Release & go live", "Monitoring & scaling"],
    cli: [
      "[06 run] care.plan(monthly) monitor(uptime, cost)",
      "✓ secure · fast · stable · 99.98% uptime",
      "◆ gate: production telemetry active",
    ],
  },
  {
    chip: "07. Learn",
    badge: "[ Solutions · Learn stage ]",
    title: "Real users, real numbers.",
    desc: "Measure usage, talk to users, and turn findings into roadmap decisions.",
    tags: ["Product analytics", "User research & weekly iteration"],
    cli: [
      "[07 learn] analytics · user calls · feedback",
      "↻ iterate(weekly) · 4 improvements shipped",
      "◆ gate: conversion bottlenecks mapped",
    ],
  },
  {
    chip: "08. Grow",
    badge: "[ Solutions · Growth stage ]",
    title: "Grow on evidence.",
    desc: "Experiments and a roadmap based on what users do—with fractional leadership.",
    tags: ["Product growth & CRO", "Fractional CPO & CTO"],
    cli: [
      "[08 growth] north_star ↑ experiments(running: 3)",
      "✻ new signal detected… ↺ back to 01",
      "◆ mood → still human",
    ],
  },
];

export type Reel = {
  code: string;
  switchLabel: string;
  title: string;
  sub: string;
  durationSec: number;
  format: string;
  image: string;
  scenes: { tag: string; caption: string }[];
};

export const reels: Reel[] = [
  {
    code: "REEL 01",
    switchLabel: "01 Brand Film",
    title: "Brand Launch Film — Hospitality Campaign",
    sub: "Video Production · Paid Social & YouTube Pre-Roll",
    durationSec: 45,
    format: "16:9 & 9:16",
    image: "/images/image_3.png",
    scenes: [
      { tag: "SCENE 01 · COLD OPEN", caption: "Architectural establishing shot with kinetic brand typography." },
      { tag: "SCENE 02 · HERO HOOK", caption: "3-second motion hook built for paid social retention." },
      { tag: "SCENE 03 · CONVERSION CTA", caption: "Direct booking offer with UTM-tracked landing link." },
    ],
  },
  {
    code: "REEL 02",
    switchLabel: "02 Social Reels",
    title: "Social Reels & Stories — Vertical Hooks",
    sub: "Instagram & TikTok · 9:16 Organic & Paid",
    durationSec: 20,
    format: "9:16 Vertical",
    image: "/images/image_4.png",
    scenes: [
      { tag: "SCENE 01 · PATTERN INTERRUPT", caption: "Fast-cut vertical motion designed to stop the thumb." },
      { tag: "SCENE 02 · PRODUCT PROOF", caption: "Live interaction with tactile micro-captions." },
      { tag: "SCENE 03 · STORY SWIPE", caption: "High-contrast end card for organic & boosted reach." },
    ],
  },
  {
    code: "REEL 03",
    switchLabel: "03 Analytics & CRO",
    title: "Conversion & Funnel Motion — GA4 Attribution",
    sub: "Analytics · Landing Page & CRO Walkthrough",
    durationSec: 35,
    format: "Desktop & Mobile",
    image: "/images/image_6.png",
    scenes: [
      { tag: "SCENE 01 · FUNNEL AUDIT", caption: "Drop-off steps across onboarding and checkout." },
      { tag: "SCENE 02 · A/B VARIANT TEST", caption: "Live telemetry comparing headline & CTA lift." },
      { tag: "SCENE 03 · REVENUE IMPACT", caption: "+38% qualified demo bookings tracked in GA4." },
    ],
  },
  {
    code: "REEL 04",
    switchLabel: "04 Ad Creative",
    title: "Multi-Channel Ad Creative — Paid Search & Social",
    sub: "Meta, Google & LinkedIn · ROAS Variants",
    durationSec: 30,
    format: "Multi-Format",
    image: "/images/image_5.png",
    scenes: [
      { tag: "SCENE 01 · AD MATRIX", caption: "Modular creative across 6 paid placements." },
      { tag: "SCENE 02 · SEARCH ALIGNMENT", caption: "Message-matched ad copy and landing hero." },
      { tag: "SCENE 03 · ROAS SCALE", caption: "Weekly creative refresh from live signals." },
    ],
  },
];

export const workCards = [
  {
    label: "Instagram & TikTok",
    title: "Social Reels & Stories",
    desc: "Vertical 9:16 hooks and storyboards for organic reach and paid boosts.",
    badge: "00:20 REEL",
    image: "/images/image_4.png",
    reel: 1,
  },
  {
    label: "Meta, Google & LinkedIn",
    title: "Multi-Channel Ad Creative",
    desc: "Display, carousel, and search-aligned visuals built for ROAS.",
    badge: "00:30 AD REEL",
    image: "/images/image_5.png",
    reel: 3,
  },
  {
    label: "GA4 & Conversion Rate",
    title: "Conversion & Funnel Motion",
    desc: "Every asset tracked with GA4 events and A/B tests to prove revenue impact.",
    badge: "00:35 WALKTHROUGH",
    image: "/images/image_6.png",
    reel: 2,
  },
];

export const scopeOptions = [
  "Strategic design",
  "Software & AI",
  "Leadership & delivery",
  "Business consulting",
  "Sprint build",
];
