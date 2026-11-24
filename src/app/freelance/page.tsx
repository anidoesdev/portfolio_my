import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CalEmbed from "@/components/CalEmbed";
import footer from "@/images/freelance-footer.jpg";
import heroArt from "@/images/freelance-hero.jpg";

export const metadata: Metadata = {
  title: "Freelance — Anika Jain",
  description:
    "Hire Anika Jain for AI agents, automation workflows and full-stack web apps. See client work and book a free 15-minute call.",
};

const EMAIL = "anidoesdev@gmail.com";
const CAL_URL = "https://cal.com/anidoesdev/15min";

/* Paste a YouTube link (unlisted is fine) to show the walkthrough on
   the Mystical Numbers case study. Left empty, the video block is not
   rendered at all — no empty frame on the live page. */
const MYSTICAL_VIDEO = "";

function youtubeEmbed(url: string): string | null {
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(url);
  return m ? `https://www.youtube.com/embed/${m[1]}?rel=0&modestbranding=1` : null;
}

const services = [
  {
    name: "AI agents & AI features",
    body: "Agents, RAG and LLM features built into your product, and tuned for reliability, accuracy and cost once they are live.",
    tags: ["Agents", "RAG", "LLM APIs", "Fine-tuning"],
  },
  {
    name: "Full-stack web apps",
    body: "From idea to launch: product websites, dashboards and SaaS apps with auth, databases, payments and deployment.",
    tags: ["Next.js", "TypeScript", "FastAPI", "Postgres"],
  },
  {
    name: "Automation workflows",
    body: "The manual work behind your business, automated: payments, emails, sheets, WhatsApp and CRM steps that run on their own.",
    tags: ["n8n / Make", "Razorpay", "Webhooks", "Google Sheets"],
  },
];

const steps = [
  { n: "01", name: "Discovery call", body: "15 minutes to understand what you need and whether I am the right fit." },
  { n: "02", name: "Proposal & quote", body: "A clear scope, timeline and price, in writing, before any work starts." },
  { n: "03", name: "Build", body: "Regular updates and working previews, so there are no surprises at the end." },
  { n: "04", name: "Launch & handover", body: "Deployed, documented and handed over, with support after launch." },
];

const faqs = [
  {
    q: "How long does a project take?",
    a: "It depends on scope. You get a timeline together with the quote after our call, before anything is agreed.",
  },
  {
    q: "How is pricing done?",
    a: "Projects are priced on scope, not by the hour. The quote is fixed once we agree on what is being built.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients in India, the UK and Australia, and overlap with your working hours for calls.",
  },
  {
    q: "Can you work on an existing product?",
    a: "Yes. Adding AI or automation to something you already run is a large part of what I do.",
  },
];

export default function FreelancePage() {
  const video = MYSTICAL_VIDEO ? youtubeEmbed(MYSTICAL_VIDEO) : null;

  return (
    <main className="fl">
      {/* ---- Intro ------------------------------------------------ */}
      <header className="fl-hero">
        {/* White cosmos against a summer sky. Above the fold, so it is
            loaded eagerly rather than lazily. */}
        <Image
          src={heroArt}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="fl-hero-field"
        />
        <div className="fl-hero-dim" aria-hidden="true" />

        <div className="fl-wrap">
          <Link href="/" className="fl-back">
            <span aria-hidden="true">◂</span> Portfolio
          </Link>

          <p className="fl-eyebrow">Freelance · Anika Jain</p>
          <h1 className="fl-title">Work with me</h1>
          <p className="fl-lede">
            I build AI agents, automation workflows and full-stack web apps
            for small businesses and startups, and take them from idea to
            something people pay for.
          </p>

          <div className="fl-actions">
            <a href="#book" className="fl-cta">
              Book a free call <span aria-hidden="true">▸</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="fl-cta" data-tone="ghost">
              Email me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      {/* ---- Services --------------------------------------------- */}
      <section className="fl-section band-paper">
        <div className="fl-wrap">
          <h2 className="fl-h2">What I build</h2>
          <ul className="fl-services">
            {services.map((s) => (
              <li key={s.name} className="glass-card fl-card">
                <h3 className="fl-h3">{s.name}</h3>
                <p className="fl-body">{s.body}</p>
                <ul className="fl-tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Client work ------------------------------------------ */}
      <section className="fl-section band-sky">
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
              A numerology and tarot coach needed a professional web
              presence and a way to sell paid classes without handling
              every registration by hand.
            </p>

            <dl className="fl-points">
              <div>
                <dt>Website</dt>
                <dd>Designed and built from scratch: services, credentials, testimonials, SEO and mobile-first design.</dd>
              </div>
              <div>
                <dt>Funnel</dt>
                <dd>Ad → landing page → Razorpay payment → instant WhatsApp group access and a confirmation email.</dd>
              </div>
              <div>
                <dt>Automation</dt>
                <dd>Every registration logged to Google Sheets and confirmed by email automatically, via n8n/Make, with no manual work for the client.</dd>
              </div>
              <div>
                <dt>Ads</dt>
                <dd>Meta Pixel with Purchase-event tracking, so campaigns optimise for actual sales.</dd>
              </div>
            </dl>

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
              Optimising an AI agent inside the client&apos;s production web
              application for reliability, accuracy and cost.
            </p>
          </article>
        </div>
      </section>

      {/* ---- Process ---------------------------------------------- */}
      <section className="fl-section band-leaf">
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
      <section className="fl-section band-paper">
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
          {/* 50rem is the narrowest the calendar keeps its compact
              three-column layout; below ~800px Cal switches to a
              stacked phone layout several times taller. */}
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
            <CalEmbed />
          </div>
        </div>
      </section>
    </main>
  );
}
