/* The freelance service catalog: what is sold, in what bundles, and
   from what price. Prices are starting points in INR (the low end of
   each range); the final quote comes after the call. Edit numbers here
   and both the service list and the package picker follow. */

export type Service = {
  name: string;
  body: string;
  /** One-time starting price in INR; null = quoted after a call. */
  from: number | null;
  /** Monthly starting price in INR, if the service has a running fee. */
  monthly?: number;
  days?: string;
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
      },
      {
        name: "Business website",
        body: "Up to 10 pages: services, team, gallery, testimonials, FAQs, enquiry or booking form, SEO, analytics.",
        from: 25000,
        days: "10–14 days",
      },
      {
        name: "Website redesign",
        body: "Your outdated site rebuilt on the same domain: new design, faster, fixed on mobile, clear call to action.",
        from: 20000,
        days: "7–12 days",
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
      },
      {
        name: "WhatsApp AI agent",
        body: "The same assistant on your WhatsApp number: answers questions, books slots, hands over to your staff.",
        from: 20000,
        monthly: 3000,
        days: "7–10 days",
      },
      {
        name: "Online booking",
        body: "Booking slots on your site, synced to Google Calendar, with double bookings blocked.",
        from: 8000,
        days: "3–4 days",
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
      },
      {
        name: "Review booster",
        body: "A review request with a direct Google link after every visit; unhappy customers come to you privately.",
        from: 5000,
        monthly: 500,
        days: "2–3 days",
      },
      {
        name: "Customer follow-ups",
        body: "Automatic follow-ups for repeat visits, renewals and unfinished plans, so customers come back.",
        from: 6000,
        monthly: 1000,
        days: "3–5 days",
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
      },
    ],
  },
];

export type Tier = {
  name: string;
  includes: string[];
  from: number | null;
  monthly?: number;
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
      { name: "Online presence", includes: ["Starter website", "Google Business Profile"], from: 15000 },
      {
        name: "Launch",
        includes: ["Business website", "Online booking", "Google Business Profile"],
        from: 35000,
      },
      {
        name: "Full system",
        includes: ["Business website", "AI chat assistant", "WhatsApp reminders", "Review booster"],
        from: 60000,
        monthly: 3000,
      },
    ],
  },
  {
    id: "outdated",
    label: "Website feels outdated",
    hint: "Slow, hard to use on a phone, no way to book or buy.",
    tiers: [
      { name: "Refresh", includes: ["Website redesign"], from: 20000 },
      {
        name: "Refresh + book",
        includes: ["Website redesign", "Online booking", "WhatsApp reminders"],
        from: 35000,
        monthly: 1000,
      },
      {
        name: "Complete renewal",
        includes: ["Website redesign", "AI chat assistant", "WhatsApp reminders", "Review booster"],
        from: 55000,
        monthly: 3000,
      },
    ],
  },
  {
    id: "manual",
    label: "Good site, everything manual",
    hint: "It looks fine, but enquiries and bookings still go through you.",
    tiers: [
      { name: "Book online", includes: ["Online booking + Google Calendar"], from: 8000 },
      {
        name: "AI front desk",
        includes: ["AI chat assistant", "WhatsApp reminders"],
        from: 22000,
        monthly: 3000,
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
      },
      {
        name: "WhatsApp autopilot",
        includes: ["WhatsApp AI agent", "WhatsApp reminders"],
        from: 25000,
        monthly: 3000,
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

const inr = new Intl.NumberFormat("en-IN");

export function price(from: number | null, monthly?: number): string {
  if (from === null && monthly === undefined) return "Quote after a call";
  const parts: string[] = [];
  if (from !== null) parts.push(`from ₹${inr.format(from)}`);
  if (monthly !== undefined) parts.push(`${from === null ? "from " : "+ "}₹${inr.format(monthly)}/mo`);
  return parts.join(" ");
}
