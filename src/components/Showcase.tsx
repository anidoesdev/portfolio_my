"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import agent from "@/images/build-agent.webp";
import call from "@/images/build-call.webp";
import fix from "@/images/build-fix.webp";
import saas from "@/images/build-saas.webp";
import { offers, type Offer } from "./freelanceWork";

/* What I build, as products on a shelf. On a wide screen the section
   holds still while the page scrolls and the shelf slides sideways; on
   anything smaller, or with reduced motion, it is a plain list. The
   distances are all in freelance.css; this only reports the progress. */

const art: Record<Offer["art"], StaticImageData> = { agent, saas, fix, call };

export default function Showcase() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const room = el.offsetHeight - window.innerHeight;
      const p = room > 0 ? -el.getBoundingClientRect().top / room : 0;
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Tabbing to a product that is off to the side brings it on screen. */
  function reveal(i: number, target: HTMLElement) {
    const el = root.current;
    if (!el || !target.matches(":focus-visible")) return;
    const pane = el.firstElementChild;
    if (!pane || getComputedStyle(pane).position !== "sticky") return;
    const room = el.offsetHeight - window.innerHeight;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top: top + (room * i) / (offers.length - 1), behavior: "instant" });
  }

  return (
    <div className="fl-show" ref={root}>
      <div className="fl-show-pane">
        <div className="fl-show-head">
          <h2 className="fl-h2">What I build</h2>
          <p className="fl-intro">
            AI that earns its place in your business. Pick the one you need.
          </p>
        </div>

        <ul className="fl-show-track">
          {offers.map((o, i) => (
            <li key={o.art} className="fl-prod" data-art={o.art} onFocus={(e) => reveal(i, e.target)}>
              <Image
                src={art[o.art]}
                alt=""
                className="fl-prod-art"
                sizes="(min-width: 1100px) 26vw, 80vw"
              />
              <div className="fl-prod-copy">
                <h3 className="fl-prod-name">
                  {o.name[0]} <br />
                  {o.name[1]}
                </h3>
                <p className="fl-prod-line">{o.line}</p>
                {o.includes.length > 0 && (
                  <ul className="fl-prod-list">
                    {o.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                <div className="fl-prod-acts">
                  <a href="#book" className="fl-pill">
                    {o.cta} <span aria-hidden="true">→</span>
                  </a>
                  {o.proof && (
                    <a
                      href={`#case-${o.proof.id}`}
                      className="fl-round"
                      aria-label={`See related work: ${o.proof.label}`}
                      title={`See related work: ${o.proof.label}`}
                    >
                      <span aria-hidden="true">↓</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="fl-show-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
