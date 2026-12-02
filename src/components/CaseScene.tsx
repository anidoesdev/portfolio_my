"use client";

import { useEffect, useState } from "react";
import type { SceneName } from "./freelanceWork";

/* One small thing to try per case study. Each draws only what the case's
   own bullets say, with placeholder shapes in place of any real data. */

function lessMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* TripHexa: drag across to turn the spreadsheet into the booking flow. */
function Compare() {
  const [at, setAt] = useState(50);
  return (
    <div className="sc-compare" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <div className="sc-side sc-after" aria-hidden="true">
        <span className="sc-tag" data-side="right">After</span>
        {["Lead captured", "Seat booked", "Payment taken"].map((t) => (
          <div key={t} className="sc-flow-row">
            <span>{t}</span>
            <span className="sc-tick">✓</span>
          </div>
        ))}
      </div>
      <div className="sc-side sc-before" aria-hidden="true">
        <span className="sc-tag">Before</span>
        <div className="sc-sheet">
          {["Trip", "Name", "Seats", "Paid"].map((h) => (
            <b key={h}>{h}</b>
          ))}
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i}>
              <span style={{ width: `${[70, 45, 60, 35, 80, 50][i % 6]}%` }} />
            </i>
          ))}
        </div>
      </div>
      <span className="sc-handle" aria-hidden="true">◂▸</span>
      <input
        type="range"
        min={4}
        max={96}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label="Compare the manual spreadsheet with the booking flow"
        aria-valuetext={at > 50 ? "Mostly the spreadsheet" : "Mostly the booking flow"}
      />
    </div>
  );
}

/* Wren: seven nights of logs folding into one reviewed recommendation. */
function Fold() {
  const [folded, setFolded] = useState(false);
  return (
    <div className="sc-fold" data-folded={folded || undefined}>
      <div className="sc-fold-stage" aria-hidden="true">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
          <div key={d} className="sc-night" style={{ "--i": i } as React.CSSProperties}>
            <span>{d}</span>
            <span className="sc-night-bar" style={{ width: `${[52, 70, 44, 63, 80, 58, 74][i]}%` }} />
          </div>
        ))}
        <div className="sc-card">
          <p className="sc-card-t">This week&apos;s recommendation</p>
          <span className="sc-line" />
          <span className="sc-line" data-short />
          <p className="sc-card-ok">✓ Reviewed by a person</p>
        </div>
      </div>
      <button type="button" className="sc-btn" onClick={() => setFolded((f) => !f)}>
        {folded ? "Show the nightly logs" : "Turn 7 nights into 1 answer"}
      </button>
    </div>
  );
}

/* Mystical Numbers: one sign-up travelling from the ad to the group. */
const STOPS = ["Ad", "Landing page", "Razorpay payment", "WhatsApp group"];
const AFTER = ["Email sent", "Row added to Sheets", "Sale tracked in Meta Pixel"];
const FUNNEL_END = STOPS.length + AFTER.length;

function Funnel() {
  const [at, setAt] = useState(0);
  const [going, setGoing] = useState(false);

  useEffect(() => {
    if (!going || at >= FUNNEL_END) return;
    const t = window.setTimeout(() => setAt((n) => n + 1), at <= STOPS.length ? 700 : 400);
    return () => window.clearTimeout(t);
  }, [going, at]);

  function run() {
    if (lessMotion()) return setAt(FUNNEL_END);
    setAt(1);
    setGoing(true);
  }

  return (
    <div className="sc-funnel">
      <ol className="sc-stops">
        {STOPS.map((s, i) => (
          <li key={s} data-on={i < at || undefined}>
            <span className="sc-stop" aria-hidden="true" />
            {s}
          </li>
        ))}
      </ol>
      <ul className="sc-after-list">
        {AFTER.map((s, i) => (
          <li key={s} data-on={i < at - STOPS.length || undefined}>
            <span aria-hidden="true">✓</span> {s}
          </li>
        ))}
      </ul>
      <button type="button" className="sc-btn" onClick={run}>
        {at === 0 ? "Send one sign-up through" : "Send another"}
      </button>
    </div>
  );
}

/* Confidential, so it stays closed. Nothing is behind the bars. */
function Redacted() {
  return (
    <div className="sc-redacted">
      <p>
        <span className="sc-bar" style={{ width: "6rem" }} aria-hidden="true" /> agent, made more <b>reliable</b>
      </p>
      <p>
        answers <span className="sc-bar" style={{ width: "4.5rem" }} aria-hidden="true" /> more <b>accurately</b>
      </p>
      <p>
        and is <b>cheaper to run</b> <span className="sc-bar" style={{ width: "5rem" }} aria-hidden="true" />
      </p>
      <p className="sc-stamp">Work in progress, details confidential</p>
    </div>
  );
}

const SCENES: Record<SceneName, () => React.JSX.Element> = {
  compare: Compare,
  fold: Fold,
  funnel: Funnel,
  redacted: Redacted,
};

export default function CaseScene({ name }: { name: SceneName }) {
  const Scene = SCENES[name];
  return (
    <div className="fl-scene">
      <Scene />
      {name !== "redacted" && <p className="sc-note">Illustration, not client data</p>}
    </div>
  );
}
