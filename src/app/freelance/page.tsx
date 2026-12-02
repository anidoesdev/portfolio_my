import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Booking from "@/components/Booking";
import CaseScene from "@/components/CaseScene";
import CurrencyToggle from "@/components/CurrencyToggle";
import FaqChat from "@/components/FaqChat";
import OpenOnHash from "@/components/OpenOnHash";
import OwnSystems from "@/components/OwnSystems";
import PackagePicker from "@/components/PackagePicker";
import Price, { CURRENCY_SCRIPT } from "@/components/Price";
import { layers, situations } from "@/components/freelanceCatalog";
import ServiceGoals from "@/components/ServiceGoals";
import Showcase from "@/components/Showcase";
import { cases, offers } from "@/components/freelanceWork";
import { SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";
import footer from "@/images/freelance-footer.jpg";
import heroArt from "@/images/freelance-hero.jpg";
import "./freelance.css";

/* The cheapest package, for the "from" on the folded card. Read from
   the catalogue so it can never quote a price the packages don't. */
const tierList = situations.flatMap((s) => s.tiers);
const DEAL_FROM = Math.min(...tierList.flatMap((t) => (t.from == null ? [] : [t.from])));
const DEAL_FROM_USD = Math.min(...tierList.flatMap((t) => (t.fromUsd == null ? [] : [t.fromUsd])));

const FL_TITLE = "AI Agents & SaaS for Founders | Anika Jain";
const FL_DESCRIPTION =
  "Revenue-driving AI systems: AI agents and SaaS products, built, launched and optimised. See proven work and book a free 15-minute strategy call.";

/* Its own link preview: opengraph-image.jpg beside this file. */
export const metadata: Metadata = {
  title: FL_TITLE,
  description: FL_DESCRIPTION,
  alternates: { canonical: "/freelance" },
  openGraph: {
    type: "website",
    siteName: "Anika Jain",
    title: FL_TITLE,
    description: FL_DESCRIPTION,
    url: "/freelance",
  },
  twitter: {
    card: "summary_large_image",
    title: FL_TITLE,
    description: FL_DESCRIPTION,
  },
};

const EMAIL = "anidoesdev@gmail.com";
const CAL_URL = "https://cal.com/anidoesdev/15min";

/* Your WhatsApp number, digits only with the country code
   (e.g. "919812345678"). While it is empty, the package buttons open
   an email instead and the WhatsApp button is not shown. */
const WHATSAPP = "";

function youtubeEmbed(url: string): string | null {
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(url);
  return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&modestbranding=1` : null;
}

const steps = [
  { n: "1", name: "Strategy call", body: "15 minutes, free. Where AI pays off, and where it doesn't." },
  { n: "2", name: "Fixed quote", body: "Scope, timeline, price and how we measure success." },
  { n: "3", name: "Build", body: "Working previews, tested as they come together." },
  { n: "4", name: "Launch", body: "Live, handed over, supported." },
];

const faqs = [
  {
    q: "What happens on the strategy call?",
    a: "You show me the workflow or product. I tell you what I would build first, what I would leave alone, and whether I am the right fit.",
  },
  {
    q: "How is pricing done?",
    a: "AI agents and SaaS work get a fixed quote after the call. Additional services have starting prices on this page. 50% upfront, 50% before launch.",
  },
  {
    q: "Will the AI say something wrong to my customers?",
    a: "It only answers from information you approve, and is tested before launch. Anything unsure goes to you.",
  },
  {
    q: "Can you work on a product that already exists?",
    a: "Yes. I can add an agent to your codebase or improve one that is already live.",
  },
  {
    q: "What do the monthly fees on additional services cover?",
    a: "Running the assistant and follow-ups, plus fixes and small changes. Hosting and WhatsApp charges are paid at cost. First month free with any package.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes: India, the UK and Australia, with a fixed quote in your currency.",
  },
];

/* What this page sells, for search engines: the service, who runs it
   (the Person on the home page, by @id) and the FAQ below. Built from
   the same data the page renders, so the two cannot drift apart. */
const PAGE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/freelance#service`,
      name: `${SITE_NAME}: AI agents & SaaS`,
      url: `${SITE_URL}/freelance`,
      description: FL_DESCRIPTION,
      email: EMAIL,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          ...offers.filter((o) => o.includes.length > 0).map((o) => o.name.join(" ")),
          ...layers.flatMap((l) => l.services.map((sv) => sv.name)),
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/freelance#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function FreelancePage() {
  return (
    <main className="fl">
      {/* Picks ₹ or $ before any price is painted. */}
      <script dangerouslySetInnerHTML={{ __html: CURRENCY_SCRIPT }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(PAGE_LD)} />

      {/* ---- Intro ------------------------------------------------ */}
      <header className="fl-hero">
        {/* A cottage, a path and a river at sunset: the whole screen
            behind the copy, dimmed. */}
        <Image
          src={heroArt}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="fl-hero-bg"
        />

        <div className="fl-hero-copy">
          <Link href="/" className="fl-back">
            <span aria-hidden="true">◂</span> Portfolio
          </Link>

          <p className="fl-eyebrow">AI agents &amp; SaaS · Anika Jain</p>
          <h1 className="fl-title">
            Revenue-driving <span className="fl-title-accent">AI systems</span>
          </h1>
          <p className="fl-lede">
            I build AI agents and SaaS products for founders, and fix the
            ones that aren&apos;t paying off yet.
          </p>

          <div className="fl-actions">
            <a href="#book" className="fl-cta">
              Book a strategy call <span aria-hidden="true">▸</span>
            </a>
            <a href="#work" className="fl-cta" data-tone="ghost">
              See proven work <span aria-hidden="true">▾</span>
            </a>
            {WHATSAPP && (
              <a
                href={`https://wa.me/${WHATSAPP}`}
                className="fl-cta"
                data-tone="ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* ---- Lead offers ------------------------------------------ */}
      <section id="build" className="fl-section fl-section-show">
        <Showcase />
      </section>

      {/* ---- Proven work ------------------------------------------ */}
      <section id="work" className="fl-section band-sky">
        <div className="fl-wrap">
          <h2 className="fl-h2">Proven work</h2>
          <p className="fl-intro">What I built, and what it changed.</p>

          <ul className="fl-trips">
            {cases.map((c) => {
              const video = c.video ? youtubeEmbed(c.video) : null;
              return (
                <li key={c.client} id={`case-${c.scene}`} className="fl-trip">
                  <div className="fl-trip-copy">
                    <div className="fl-case-head">
                      <p className="fl-client">{c.client}</p>
                      <span className="fl-badge" data-tone={c.ongoing ? "ongoing" : undefined}>
                        {c.ongoing ? "Ongoing client" : c.kind}
                      </span>
                    </div>
                    <h3 className="fl-h3">{c.title}</h3>
                    <p className="fl-stat">
                      <span className="fl-stat-n">{c.stat}</span>{" "}
                      <span className="fl-stat-l">{c.statLabel}</span>
                    </p>
                    <ul className="fl-tier-list">
                      {[...(c.results ?? []), ...c.points].map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <CaseScene name={c.scene} />
                  {video && (
                    <div className="fl-video">
                      <iframe
                        src={video}
                        title={`${c.client} project walkthrough`}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---- Own systems ------------------------------------------ */}
      <section className="fl-section band-leaf">
        <div className="fl-wrap">
          <h2 className="fl-h2">My own AI systems</h2>
          <OwnSystems />

          <div className="fl-svc-cta">
            <a href="#book" className="fl-pill">
              Book a strategy call <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---- Process ---------------------------------------------- */}
      <section className="fl-section band-paper">
        <div className="fl-wrap">
          <h2 className="fl-h2">How I work</h2>
          <ol className="fl-way">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="fl-way-stop" aria-hidden="true">
                  {s.n}
                </span>
                <h3 className="fl-way-name">{s.name}</h3>
                <p className="fl-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- Additional services ---------------------------------- */}
      <section id="services" className="fl-section band-sky">
        <div className="fl-wrap">
          <div className="fl-head-row">
            <div>
              <h2 className="fl-h2">Additional services</h2>
              <p className="fl-intro">
                Websites and smaller systems for local and service businesses.{" "}
                <a href="#packages" className="fl-deal-link">
                  Need a few? See bundle packages <span aria-hidden="true">↓</span>
                </a>
              </p>
            </div>
            <CurrencyToggle />
          </div>
          <ServiceGoals />

          <p className="fl-note">
            Starting prices. Hosting, domain and WhatsApp/SMS message fees billed at actual cost.
          </p>

          {/* Packages stay folded: they are for a smaller buyer than the
              one this page leads with. The fold is drawn as an offer card,
              not a footnote bar, so it is not missed. */}
          <details id="packages" className="fl-more fl-deal">
            <summary>
              <span className="fl-deal-copy">
                <span className="fl-deal-eyebrow">Bundle packages</span>
                <span className="fl-deal-title">
                  Combine services, save <em>~15%</em>
                </span>
                <span className="fl-deal-from">
                  Three packages for every stage, <Price from={DEAL_FROM} fromUsd={DEAL_FROM_USD} />
                </span>
              </span>
              <span className="fl-deal-btn" aria-hidden="true">
                <span className="fl-deal-btn-show">
                  View packages <span className="fl-deal-arrow">→</span>
                </span>
                <span className="fl-deal-btn-hide">Hide packages −</span>
              </span>
            </summary>
            <div className="fl-more-body">
              <PackagePicker email={EMAIL} whatsapp={WHATSAPP} />
            </div>
          </details>
          <OpenOnHash id="packages" />

          {WHATSAPP && (
            <div className="fl-svc-cta">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                className="fl-ask"
                data-india-only
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp me <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ---- FAQ -------------------------------------------------- */}
      <section className="fl-section band-paper">
        <div className="fl-wrap">
          <h2 className="fl-h2">Questions</h2>
          <FaqChat faqs={faqs} />
        </div>
      </section>

      {/* ---- Booking ---------------------------------------------- */}
      <section id="book" className="fl-book">
        {/* A seaside tram stop under a bright sky. */}
        <Image src={footer} alt="" fill sizes="100vw" className="fl-book-field" />
        <div className="fl-book-dim" aria-hidden="true" />

        <div className="fl-wrap fl-book-grid">
          {/* 50rem is the narrowest the Cal.com calendar keeps its
              compact three-column layout; below 800px the page shows
              its own day-and-time picker instead (SlotPicker). */}
          <div className="fl-book-copy">
            <p className="fl-eyebrow">Free · 15 minutes</p>
            <h2 className="fl-title fl-book-title">
              Book a strategy call to automate your workflow
            </h2>
            <p className="fl-lede">
              Bring the workflow or product that is costing you most. If I
              am not the right fit, I will say so on the call.
            </p>

            <p className="fl-fallback">
              Calendar not loading?{" "}
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                Open the booking page
              </a>{" "}
              or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>

          <div className="fl-cal-frame">
            <Booking />
          </div>
        </div>
      </section>
    </main>
  );
}
