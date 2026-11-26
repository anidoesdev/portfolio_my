/* The freelance service catalog: what is sold, in what bundles, and
   from what price. Every price is a starting point, kept twice: INR for
   visitors in India, USD for everyone else (the USD figures follow the
   international catalog). The final quote comes after the call. Edit
   numbers here and both the service list and the package picker follow. */

export type Service = {
  name: string;
  body: string;
  /** One-time starting price in INR; null = quoted after a call. */
  from: number | null;
  /** Monthly starting price in INR, if the service has a running fee. */
  monthly?: number;
  /** The same two prices in USD, for visitors outside India. */
  fromUsd?: number;
  monthlyUsd?: number;
  days?: string;
  /** Shown only in International pricing (no India price set). */
  intlOnly?: boolean;
};

export type Layer = {
  n: string;
  name: string;
  line: string;
  services: Service[];
};

export const layers: Layer[] = [
  {
    n: "01",
    name: "Get online",
    line: "A site people find, trust and can act on from their phone.",
    services: [
      {
        name: "Starter website",
        body: "1–5 pages, mobile-first, click-to-call, WhatsApp button, map, contact form, basic SEO.",
        from: 12000,
        days: "5–7 days",
        fromUsd: 799,
      },
      {
        name: "Business website",
        body: "Up to 10 pages: services, team, gallery, testimonials, FAQs, enquiry or booking form, SEO, analytics.",
        from: 25000,
        days: "10–14 days",
        fromUsd: 1799,
      },
      {
        name: "Website redesign",
        body: "Your outdated site rebuilt on the same domain: new design, faster, fixed on mobile, clear call to action.",
        from: 20000,
        days: "7–12 days",
        fromUsd: 1499,
      },
      {
        name: "Web app or SaaS",
        body: "Dashboards, portals and SaaS products with auth, database, payments and deployment.",
        from: null,
      },
      {
        name: "Google Business Profile",
        body: "Categories, services, photos, posts and a booking link, set up to show in local search.",
        from: 4000,
        days: "2–3 days",
        fromUsd: 199,
      },
    ],
  },
  {
    n: "02",
    name: "Never miss a customer",
    line: "Every enquiry answered and booked, even after hours.",
    services: [
      {
        name: "AI chat assistant",
        body: "A 24/7 assistant on your site, trained on your services, prices and FAQs, in English and Hindi. Books straight into your calendar.",
        from: 15000,
        monthly: 2000,
        days: "5–7 days",
        fromUsd: 1499,
        monthlyUsd: 149,
      },
      {
        name: "WhatsApp AI agent",
        body: "The same assistant on your WhatsApp number: answers questions, books slots, hands over to your staff.",
        from: 20000,
        monthly: 3000,
        days: "7–10 days",
        fromUsd: 1999,
        monthlyUsd: 199,
      },
      {
        name: "Online booking",
        body: "Booking slots on your site, synced to Google Calendar, with double bookings blocked.",
        from: 8000,
        days: "3–4 days",
        fromUsd: 599,
      },
      {
        name: "Missed-call text-back",
        body: "Any call you miss gets an instant text with your booking link, so the caller doesn't ring the next business on Google.",
        from: null,
        fromUsd: 399,
        monthlyUsd: 49,
        days: "3 days",
        intlOnly: true,
      },
      {
        name: "AI features in your product",
        body: "Agents, RAG and LLM features built into an existing app, and tuned for accuracy and cost.",
        from: null,
      },
    ],
  },
  {
    n: "03",
    name: "Automate the busywork",
    line: "The repeat work behind your business, running on its own.",
    services: [
      {
        name: "WhatsApp reminders",
        body: "Confirmation, 24-hour and 2-hour reminders with a reschedule link, so fewer people no-show.",
        from: 8000,
        monthly: 1000,
        days: "4–6 days",
        fromUsd: 699,
        monthlyUsd: 79,
      },
      {
        name: "Review booster",
        body: "A review request with a direct Google link after every visit; unhappy customers come to you privately.",
        from: 5000,
        monthly: 500,
        days: "2–3 days",
        fromUsd: 399,
        monthlyUsd: 49,
      },
      {
        name: "Customer follow-ups",
        body: "Automatic follow-ups for repeat visits, renewals and unfinished plans, so customers come back.",
        from: 6000,
        monthly: 1000,
        days: "3–5 days",
        fromUsd: 499,
        monthlyUsd: 79,
      },
      {
        name: "Custom workflows",
        body: "Payments, emails, sheets, WhatsApp and CRM steps joined up with n8n, Make or code.",
        from: null,
      },
      {
        name: "Care plan",
        body: "Hosting, updates, backups, small edits and a monthly report of bookings and chats.",
        from: null,
        monthly: 1500,
        monthlyUsd: 99,
      },
    ],
  },
];

export type Tier = {
  name: string;
  includes: string[];
  from: number | null;
  monthly?: number;
  fromUsd?: number;
  monthlyUsd?: number;
};

export type Situation = {
  id: string;
  label: string;
  hint: string;
  /** Basic, Recommended, Complete. */
  tiers: [Tier, Tier, Tier];
};

export const situations: Situation[] = [
  {
    id: "none",
    label: "No website yet",
    hint: "Just a Google listing or an Instagram page.",
    tiers: [
      { name: "Online presence", includes: ["Starter website", "Google Business Profile"], from: 15000, fromUsd: 999 },
      {
        name: "Launch",
        includes: ["Business website", "Online booking", "Google Business Profile"],
        from: 35000,
        fromUsd: 2199,
      },
      {
        name: "Full system",
        includes: ["Business website", "AI chat assistant", "WhatsApp reminders", "Review booster"],
        from: 60000,
        monthly: 3000,
        fromUsd: 3999,
        monthlyUsd: 249,
      },
    ],
  },
  {
    id: "outdated",
    label: "Website feels outdated",
    hint: "Slow, hard to use on a phone, no way to book or buy.",
    tiers: [
      { name: "Refresh", includes: ["Website redesign"], from: 20000, fromUsd: 1499 },
      {
        name: "Refresh + book",
        includes: ["Website redesign", "Online booking", "WhatsApp reminders"],
        from: 35000,
        monthly: 1000,
        fromUsd: 2299,
        monthlyUsd: 79,
      },
      {
        name: "Complete renewal",
        includes: ["Website redesign", "AI chat assistant", "WhatsApp reminders", "Review booster"],
        from: 55000,
        monthly: 3000,
        fromUsd: 3499,
        monthlyUsd: 249,
      },
    ],
  },
  {
    id: "manual",
    label: "Good site, everything manual",
    hint: "It looks fine, but enquiries and bookings still go through you.",
    tiers: [
      { name: "Book online", includes: ["Online booking + Google Calendar"], from: 8000, fromUsd: 599 },
      {
        name: "AI front desk",
        includes: ["AI chat assistant", "WhatsApp reminders"],
        from: 22000,
        monthly: 3000,
        fromUsd: 1899,
        monthlyUsd: 199,
      },
      {
        name: "Automated business",
        includes: [
          "AI chat assistant",
          "WhatsApp AI agent",
          "WhatsApp reminders",
          "Review booster",
          "Customer follow-ups",
        ],
        from: 50000,
        monthly: 5000,
        fromUsd: 3999,
        monthlyUsd: 449,
      },
    ],
  },
  {
    id: "automate",
    label: "Set up, want more automation",
    hint: "You already take bookings or orders online.",
    tiers: [
      {
        name: "Grow reviews",
        includes: ["Review booster", "Customer follow-ups"],
        from: 10000,
        monthly: 1500,
        fromUsd: 799,
        monthlyUsd: 119,
      },
      {
        name: "WhatsApp autopilot",
        includes: ["WhatsApp AI agent", "WhatsApp reminders"],
        from: 25000,
        monthly: 3000,
        fromUsd: 2399,
        monthlyUsd: 249,
      },
      {
        name: "Custom build",
        includes: ["Audit of your current tools", "Automations built to fit"],
        from: null,
      },
    ],
  },
];

export const tierLabels = ["Basic", "Recommended", "Complete"] as const;

export type Currency = "inr" | "usd";

const money: Record<Currency, (n: number) => string> = {
  inr: (n) => "₹" + new Intl.NumberFormat("en-IN").format(n),
  usd: (n) => "$" + new Intl.NumberFormat("en-US").format(n),
};

/** "from ₹12,000 + ₹2,000/mo", or "Quote after a call" when there is
    no starting price in that currency. */
export function price(
  from: number | null | undefined,
  monthly: number | undefined,
  cur: Currency = "inr",
): string {
  const f = money[cur];
  if (from == null && monthly === undefined) return "Quote after a call";
  const parts: string[] = [];
  if (from != null) parts.push(`from ${f(from)}`);
  if (monthly !== undefined) parts.push(`${from == null ? "from " : "+ "}${f(monthly)}/mo`);
  return parts.join(" ");
}
