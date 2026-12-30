export const site = {
  name: "Flying Promotion",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://almosthuman.tech",
  email: "office@almosthuman.tech",
  title: "Flying Promotion | Campaigns, websites and software",
  description:
    "One team for the film, the reels, the ads and the website they lead to, plus the software behind it. Send a brief and hear back within 24 hours.",
  tagline: "Ship fast. Stay human.",
};

export const nav = [
  { label: "Campaigns", href: "#marketing-media" },
  { label: "Services", href: "#deliverables" },
  { label: "Process", href: "#channel-craft" },
  { label: "Ways to work", href: "#pricing" },
];

/** Every value here is sent as-is in the `scope` field of POST /api/brief. */
export const scopeOptions = [
  "Brand film",
  "Social reels",
  "Ad creative",
  "Website",
  "Strategic design",
  "Software & AI",
  "Leadership & delivery",
  "Business consulting",
  "Sprint build",
] as const;

export type Scope = (typeof scopeOptions)[number];

export type HeroBill = {
  label: string;
  scope: Scope;
  image?: string;
  position?: string;
};

export const heroBills: Record<"left" | "right", [HeroBill, HeroBill]> = {
  left: [
    { label: "Reels", scope: "Social reels", image: "/images/image_4.webp", position: "30% 50%" },
    { label: "Websites", scope: "Website" },
  ],
  right: [
    { label: "Ads", scope: "Ad creative", image: "/images/image_5.webp", position: "78% 50%" },
    { label: "Film", scope: "Brand film", image: "/images/image_3.webp", position: "40% 50%" },
  ],
};

export type Campaign = {
  key: string;
  name: string;
  scope: Scope;
  line: string;
  image: string;
  /** object-position for the landscape, square and portrait crops. */
  crops: [string, string, string];
  placements: [string, string, string];
  beats: [string, string][];
};

export const campaigns: Campaign[] = [
  {
    key: "film",
    name: "Brand film",
    scope: "Brand film",
    line: "A launch film for paid social and YouTube, planned so every cut comes from the same shoot.",
    image: "/images/image_3.webp",
    crops: ["50% 50%", "42% 50%", "88% 50%"],
    placements: ["YouTube pre-roll", "Feed", "Stories"],
    beats: [
      ["Opens on", "the place, with your name moving through it"],
      ["Hooks with", "one idea in the first three seconds"],
      ["Ends on", "a direct offer and a link you can track"],
    ],
  },
  {
    key: "reels",
    name: "Reels",
    scope: "Social reels",
    line: "Vertical video for Instagram and TikTok, made for organic posts and paid boosts.",
    image: "/images/image_4.webp",
    crops: ["50% 45%", "35% 50%", "31% 50%"],
    placements: ["YouTube", "Feed", "Reels and TikTok"],
    beats: [
      ["Opens on", "a fast cut that stops the thumb"],
      ["Hooks with", "the product in someone's hands"],
      ["Ends on", "a clear end card for the next tap"],
    ],
  },
  {
    key: "ads",
    name: "Ads",
    scope: "Ad creative",
    line: "Display, carousel and search creative for Meta, Google and LinkedIn that matches the page it opens.",
    image: "/images/image_5.webp",
    crops: ["50% 50%", "75% 50%", "80% 50%"],
    placements: ["Display", "Carousel", "Story ads"],
    beats: [
      ["Opens on", "one message, laid out for each placement"],
      ["Hooks with", "the words people searched for"],
      ["Ends on", "a landing page that says the same thing"],
    ],
  },
  {
    key: "landing",
    name: "Landing pages",
    scope: "Website",
    line: "The page the campaign points to, with analytics and A/B tests set up before the first click arrives.",
    image: "/images/image_6.webp",
    crops: ["50% 50%", "50% 50%", "38% 50%"],
    placements: ["Desktop", "Tablet", "Phone"],
    beats: [
      ["Opens on", "the promise the ad just made"],
      ["Hooks with", "one action, tested against another"],
      ["Ends on", "numbers that show where people leave"],
    ],
  },
];

export type Service = {
  key: "design" | "software" | "leadership" | "business";
  title: string;
  summary: string;
  outputs: string[];
  scope: Scope;
};

export const services: Service[] = [
  {
    key: "design",
    title: "Strategic design",
    summary: "Decide what is worth making, then make it feel right across brand, web and product.",
    outputs: ["Product strategy and vision sprints", "UX, design systems and conversion", "Brand, website and growth assets"],
    scope: "Strategic design",
  },
  {
    key: "software",
    title: "Software and AI",
    summary: "Dashboards, AI agents and workflows built for how your company works. The code lives in your repository from day one.",
    outputs: ["Web, mobile and internal tools", "AI agents and workflow automation", "Data, cloud and modernisation"],
    scope: "Software & AI",
  },
  {
    key: "leadership",
    title: "Leadership and delivery",
    summary: "A product or technology lead beside your team, without a full-time hire.",
    outputs: ["Fractional CPO and CTO", "Weekly delivery with Friday demos", "AI adoption and technical due diligence"],
    scope: "Leadership & delivery",
  },
  {
    key: "business",
    title: "Business consulting",
    summary: "Where to play, how to price and how to win, worked out before anyone writes code.",
    outputs: ["Vision and opportunity mapping", "Startup validation sprints", "Launch strategy and growth"],
    scope: "Business consulting",
  },
];

export type Stage = { name: string; title: string; desc: string; keep: string };

export const stages: Stage[] = [
  {
    name: "Signal",
    title: "Find the problems worth solving.",
    desc: "We audit your market, users and numbers to show where the value is.",
    keep: "a short list of problems worth solving, with the riskiest assumptions named",
  },
  {
    name: "Ideate",
    title: "Turn a conviction into a plan.",
    desc: "Business vision, model and strategy, so you start with structure.",
    keep: "a strategy, its risks and a 90-day plan",
  },
  {
    name: "Validate",
    title: "Prove it before you build it.",
    desc: "A clickable prototype goes in front of real users for a five-day sprint.",
    keep: "a tested prototype and an answer: go, pivot or stop",
  },
  {
    name: "Shape",
    title: "One story, from brand to product.",
    desc: "Brand, website and product UX, with the design system behind them.",
    keep: "a brand and a design system your own team can use",
  },
  {
    name: "Build",
    title: "Build it properly from line one.",
    desc: "A first version, a full product or custom AI software, shown to you every Friday.",
    keep: "tested, documented software in your own repository",
  },
  {
    name: "Run",
    title: "Keep it fast, safe and yours.",
    desc: "Release, monitoring and maintenance, so people get a reliable product every day.",
    keep: "a live product with monitoring in place",
  },
  {
    name: "Learn",
    title: "Real users, real numbers.",
    desc: "We measure usage, talk to users and turn what we find into roadmap decisions.",
    keep: "a clear picture of what people do and where they drop off",
  },
  {
    name: "Grow",
    title: "Grow on evidence.",
    desc: "Experiments and a roadmap based on what users do, with product leadership to run them.",
    keep: "a tested roadmap for what comes next",
  },
];

export const waysToWork = [
  {
    title: "Lead Team",
    how: "Monthly partnership",
    desc: "A product or technology lead for part of the week, or a full design, engineering and AI team that shows you a working demo every Friday.",
    fits: "Choose this when the work is ongoing and you want the same people on it.",
    scope: "Leadership & delivery" as Scope,
    action: "Ask about a Lead Team",
  },
  {
    title: "Sprint Build",
    how: "Fixed-price project",
    desc: "One week to test an idea, or a run of sprints to ship finished work into your hands.",
    fits: "Choose this when you know what you want to launch.",
    scope: "Sprint build" as Scope,
    action: "Scope a Sprint Build",
  },
];
