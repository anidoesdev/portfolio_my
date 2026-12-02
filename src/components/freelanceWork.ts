/* The lead of /freelance: what is sold first and the proof behind it.
   The smaller, priced services live in freelanceCatalog.ts.

   Everything in `cases` and `builds` is stated elsewhere already: the
   Experience section, or the project's own README. When a client hands
   over a real number (sign-ups, hours saved, cost per run), put it in
   that case's `results` and it shows above the other points. */

export type Offer = {
  art: "agent" | "saas" | "fix" | "call";
  /** Two short lines. */
  name: [string, string];
  line: string;
  includes: string[];
  cta: string;
  /** The case in Proven work that fits it best (by scene name). */
  proof?: { id: SceneName; label: string };
};

export const offers: Offer[] = [
  {
    art: "agent",
    name: ["AI", "agents"],
    line: "Answers, qualifies and acts.",
    includes: [
      "Connected to your tools and data",
      "Human approval on risky steps",
      "Tested before it meets a customer",
    ],
    cta: "Build my agent",
    proof: { id: "funnel", label: "Mystical Numbers" },
  },
  {
    art: "saas",
    name: ["SaaS", "products"],
    line: "From idea to something you can sell.",
    includes: [
      "Auth, database and dashboards",
      "Booking and payment flows",
      "AI features built in from the start",
    ],
    cta: "Build my SaaS",
    proof: { id: "compare", label: "TripHexa" },
  },
  {
    art: "fix",
    name: ["Agent", "rescue"],
    line: "Slow, costly or wrong? Fixed.",
    includes: [
      "Trace and failure review",
      "Prompt, retrieval and tool fixes",
      "Lower model costs, evals you keep",
    ],
    cta: "Fix my agent",
    proof: { id: "redacted", label: "AI agent optimisation" },
  },
  {
    art: "call",
    name: ["Not", "sure?"],
    line: "Take 15 minutes, free. Show me the workflow and I'll tell you what I'd build first.",
    includes: [],
    cta: "Book a strategy call",
  },
];

export type SceneName = "compare" | "fold" | "funnel" | "redacted";

export type Case = {
  client: string;
  kind: string;
  title: string;
  stat: string;
  statLabel: string;
  /** Client-confirmed numbers; shown first when present. */
  results?: string[];
  points: string[];
  ongoing?: boolean;
  scene: SceneName;
  video?: string;
};

export const cases: Case[] = [
  {
    client: "TripHexa",
    scene: "compare",
    kind: "Full-time role",
    title: "Travel SaaS, zero to MVP",
    stat: "3 months",
    statLabel: "from zero to a working MVP",
    points: [
      "Lead capture, booking and payment flows replaced manual spreadsheets.",
      "New dashboard views went from days to hours with a reusable component library.",
      "One trip template runs dozens of departures with no duplicated data.",
    ],
  },
  {
    client: "Wren · UK",
    scene: "fold",
    kind: "Contracted MVP",
    title: "Children's sleep product",
    stat: "Sole engineer",
    statLabel: "from data model to review console",
    points: [
      "Shipped ahead of a 50-family validation study.",
      "Turns nightly parent logs into one human-reviewed weekly recommendation.",
      "Consent, age gating and row-level security enforced in the database for UK GDPR.",
    ],
  },
  {
    client: "Mystical Numbers · India",
    scene: "funnel",
    kind: "Freelance client",
    title: "Paid-class sales system",
    stat: "Ad to access",
    statLabel: "payment and group entry, automated",
    points: [
      "Ad, landing page, Razorpay payment, then instant WhatsApp group access.",
      "Emails and Sheets records run on their own after each payment.",
      "Meta Pixel tracks sales back to the ads.",
    ],
    /* Paste a YouTube link (unlisted is fine) to show the walkthrough.
       Left empty, no video block is rendered. */
    video: "",
  },
  {
    client: "Australian client · Confidential",
    scene: "redacted",
    kind: "Freelance client",
    title: "AI agent optimisation",
    stat: "In production",
    statLabel: "an agent inside a live web application",
    ongoing: true,
    points: [
      "Making the agent more reliable and accurate.",
      "Bringing down what it costs to run.",
    ],
  },
];

export type Build = {
  name: string;
  line: string;
  points: string[];
  live?: string;
  demo: string;
  code: string;
};

export const builds: Build[] = [
  {
    name: "Runnel",
    line: "Workflow platform with an AI assistant",
    points: [
      "The assistant builds and repairs workflows on a draft.",
      "Only a person can apply that draft to the live workflow.",
    ],
    live: "https://runnel.anidoes.dev",
    demo: "https://youtu.be/rJjDvglWWPY",
    code: "https://github.com/anidoesdev/Runnel",
  },
  {
    name: "Synthesis",
    line: "Five-agent research system",
    points: [
      "Claims whose quote is not found in the paper are never cited.",
      "Tested against a 50-question benchmark.",
    ],
    demo: "https://youtu.be/t_CoEtQ6FMA",
    code: "https://github.com/anidoesdev/synthesis",
  },
  {
    name: "Distill",
    line: "Fine-tuned extraction model",
    points: [
      "Key-findings F1 from 49.2% to 65.9% over the base model, on 190 examples.",
      "Cut from 3.1 GB to 1.2 GB.",
    ],
    demo: "https://youtu.be/W04V_AVxU6E",
    code: "https://github.com/anidoesdev/distill",
  },
];
