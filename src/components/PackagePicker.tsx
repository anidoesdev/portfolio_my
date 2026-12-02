"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { situations, tierLabels, type Tier } from "./freelanceCatalog";
import Price from "./Price";

/* "Where are you starting from?" — four situations as tabs, each
   showing three packages with the middle one marked Recommended. Every
   package's button opens a message that already names it, so the first
   reply from a visitor says what they want. */

type Props = {
  email: string;
  /** Digits only with country code, e.g. "919812345678". Empty = email. */
  whatsapp: string;
};

function askHref(tier: Tier, situation: string, { email, whatsapp }: Props) {
  const text = `Hi Anika, I'm interested in the "${tier.name}" package (${situation}). Can we talk?`;
  return whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`
    : `mailto:${email}?subject=${encodeURIComponent(`${tier.name} package`)}&body=${encodeURIComponent(text)}`;
}

export default function PackagePicker(props: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + situations.length) % situations.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="fl-picker">
      <div className="fl-picks" role="tablist" aria-label="Where are you starting from?">
        {situations.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`pick-${s.id}`}
            aria-selected={i === active}
            aria-controls={`pick-panel-${s.id}`}
            tabIndex={i === active ? 0 : -1}
            className="fl-pick"
            onClick={() => setActive(i)}
            onKeyDown={onKey}
          >
            <span className="fl-pick-label">{s.label}</span>
            <span className="fl-pick-hint">{s.hint}</span>
          </button>
        ))}
      </div>

      {/* Every situation's packages are in the HTML, the unselected ones
          hidden, so search engines see all twelve, not just the first. */}
      {situations.map((sit, si) => (
      <ul
        key={sit.id}
        id={`pick-panel-${sit.id}`}
        role="tabpanel"
        aria-labelledby={`pick-${sit.id}`}
        className="fl-tiers"
        hidden={si !== active}
      >
        {sit.tiers.map((t, i) => (
          <li key={t.name} className="glass-card fl-tier" data-featured={i === 1 || undefined}>
            <p className="fl-tier-kind">{tierLabels[i]}</p>
            <h3 className="fl-h3">{t.name}</h3>
            <p className="fl-tier-price">
              <Price from={t.from} monthly={t.monthly} fromUsd={t.fromUsd} monthlyUsd={t.monthlyUsd} />
            </p>
            <ul className="fl-tier-list">
              {t.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href={askHref(t, sit.label.toLowerCase(), props)}
              className="fl-ask"
              target={props.whatsapp ? "_blank" : undefined}
              rel={props.whatsapp ? "noopener noreferrer" : undefined}
            >
              Ask about this <span aria-hidden="true">▸</span>
            </a>
          </li>
        ))}
      </ul>
      ))}
    </div>
  );
}
