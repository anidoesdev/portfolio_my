import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Booking from "@/components/Booking";
import PackagePicker from "@/components/PackagePicker";
import CurrencyToggle from "@/components/CurrencyToggle";
import { layers } from "@/components/freelanceCatalog";
import Price, { CURRENCY_SCRIPT } from "@/components/Price";
import footer from "@/images/freelance-footer.jpg";
import heroArt from "@/images/freelance-hero.jpg";

const FL_TITLE = "Freelance — Anika Jain";
const FL_DESCRIPTION =
  "Websites, AI assistants and automations for any business, with packages and starting prices. See client work and book a free 15-minute call.";

/* Its own link preview: opengraph-image.jpg beside this file. */
export const metadata: Metadata = {
  title: FL_TITLE,
  description: FL_DESCRIPTION,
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

/* Paste a YouTube link (unlisted is fine) to show the walkthrough on
   the Mystical Numbers case study. Left empty, the video block is not
   rendered at all — no empty frame on the live page. */
const MYSTICAL_VIDEO = "";

function youtubeEmbed(url: string): string | null {
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(url);
  return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&modestbranding=1` : null;
}

const steps = [
  { n: "01", name: "Free call", body: "15 minutes on what you need." },
  { n: "02", name: "Fixed quote", body: "Scope, timeline and price in writing." },
  { n: "03", name: "Build", body: "Working previews as it comes together." },
  { n: "04", name: "Launch", body: "Live, handed over, supported." },
];

const faqs = [
  {
    q: "How is pricing done?",
    a: "Prices above are starting points. You get a fixed quote after a call. 50% upfront, 50% before launch.",
  },
  {
    q: "What do the monthly fees cover?",
    a: "Running the AI assistant and automations, plus fixes and small changes. Hosting and WhatsApp charges are paid at cost. First month free with any package.",
  },
  {
    q: "Will the AI say something wrong to my customers?",
    a: "It only answers from information you approve. Anything unsure goes to you.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes: India, the UK and Australia, with a fixed quote in your currency.",
  },
];

export default function FreelancePage() {
  const video = MYSTICAL_VIDEO ? youtubeEmbed(MYSTICAL_VIDEO) : null;

  return (
    <main className="fl">
      {/* Picks ₹ or $ before any price is painted. */}
      <script dangerouslySetInnerHTML={{ __html: CURRENCY_SCRIPT }} />

      {/* ---- Intro ------------------------------------------------ */}
      <header className="fl-hero">
        {/* A cottage, a path and a river at sunset: the whole screen
            behind the copy, dimmed. */}
        <Image
          src={heroArt}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="fl-hero-bg"
        />

        <div className="fl-hero-copy">
          <Link href="/" className="fl-back">
            <span aria-hidden="true">◂</span> Portfolio
          </Link>

          <p className="fl-eyebrow">Freelance · Anika Jain</p>
          <h1 className="fl-title">
            Work <span className="fl-title-accent">with me</span>
          </h1>
          <p className="fl-lede">
            Websites, AI assistants and automations that win you
            customers and save you hours.
          </p>

          <div className="fl-actions">
            <a href="#book" className="fl-cta">
              Book a free call <span aria-hidden="true">▸</span>
            </a>
            <a href="#packages" className="fl-cta" data-tone="ghost">
              See packages <span aria-hidden="true">▾</span>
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
            <a href={`mailto:${EMAIL}`} className="fl-cta" data-tone="ghost">
              Email me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

      </header>

      {/* ---- Services --------------------------------------------- */}
      <section className="fl-section band-paper">
        <div className="fl-wrap">
          <div className="fl-head-row">
            <div>
              <h2 className="fl-h2">What I build</h2>
              <p className="fl-intro">Pick one, or combine them.</p>
            </div>
            <CurrencyToggle />
          </div>
          <ol className="fl-services">
            {layers.map((l) => (
              <li key={l.n} className="glass-card fl-card">
                <span className="fl-step-n">{l.n}</span>
                <h3 className="fl-h3">{l.name}</h3>
                <p className="fl-body">{l.line}</p>
                <ul className="fl-svcs">
                  {l.services.map((s) => (
                    /* One line each: what it is and what it costs. The
                       full description is on hover, for whoever wants it. */
                    <li
                      key={s.name}
                      title={s.body}
                      className="fl-svc-head"
                      data-intl-only={s.intlOnly || undefined}
                    >
                      <span className="fl-svc-name">{s.name}</span>
                      <span className="fl-svc-price">
                        <Price from={s.from} monthly={s.monthly} fromUsd={s.fromUsd} monthlyUsd={s.monthlyUsd} />
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <p className="fl-note">
            Hosting, domain and WhatsApp/SMS message fees billed at actual cost.
          </p>

          {/* Something to do once the list has been read. */}
          <div className="fl-svc-cta">
            <a href="#book" className="fl-ask" data-tone="solid">
              Book a 15-min call <span aria-hidden="true">▸</span>
            </a>
            {WHATSAPP && (
              <a
                href={`https://wa.me/${WHATSAPP}`}
                className="fl-ask"
                data-india-only
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp me <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ---- Packages --------------------------------------------- */}
      <section id="packages" className="fl-section band-sky">
        <div className="fl-wrap">
          <div className="fl-head-row">
            <div>
              <h2 className="fl-h2">Packages</h2>
              <p className="fl-intro">Where are you starting from? Bundles save ~15%.</p>
            </div>
            <CurrencyToggle />
          </div>
          <PackagePicker email={EMAIL} whatsapp={WHATSAPP} />
          <p className="fl-note">
            Starting prices. Fixed quote after a free call.
          </p>
        </div>
      </section>

      {/* ---- Client work ------------------------------------------ */}
      <section className="fl-section band-leaf">
        <div className="fl-wrap">
          <h2 className="fl-h2">Client work</h2>

          <article className="glass-card fl-case">
            <div className="fl-case-head">
              <div>
                <p className="fl-client">Mystical Numbers · India</p>
                <h3 className="fl-h3">Website, paid class funnel &amp; automation</h3>
              </div>
              <span className="fl-badge">Live</span>
            </div>

            <p className="fl-body">
              A paid-class business for a numerology &amp; tarot coach, running
              without manual work.
            </p>
            <ul className="fl-tags">
              <li>Website from scratch</li>
              <li>Ad → Razorpay → WhatsApp funnel</li>
              <li>Auto emails &amp; Sheets logging</li>
              <li>Meta Pixel sales tracking</li>
            </ul>

            {video && (
              <div className="fl-video">
                <iframe
                  src={video}
                  title="Mystical Numbers project walkthrough"
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </article>

          <article className="glass-card fl-case">
            <div className="fl-case-head">
              <div>
                <p className="fl-client">Australian client · Confidential</p>
                <h3 className="fl-h3">AI agent optimisation</h3>
              </div>
              <span className="fl-badge" data-tone="ongoing">Ongoing</span>
            </div>
            <p className="fl-body">
              Making a live AI agent more reliable, accurate and cheaper to run.
            </p>
          </article>
        </div>
      </section>

      {/* ---- Process ---------------------------------------------- */}
      <section className="fl-section band-paper">
        <div className="fl-wrap">
          <h2 className="fl-h2">How I work</h2>
          <ol className="fl-steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="fl-step-n">{s.n}</span>
                <h3 className="fl-h3">{s.name}</h3>
                <p className="fl-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---- FAQ -------------------------------------------------- */}
      <section className="fl-section band-sky">
        <div className="fl-wrap">
          <h2 className="fl-h2">Questions</h2>
          <div className="fl-faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="fl-body">{f.a}</p>
              </details>
            ))}
          </div>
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
            <h2 className="fl-title">Book a call</h2>
            <p className="fl-lede">
              Tell me what you are building. If I am not the right fit, I
              will say so on the call.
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
