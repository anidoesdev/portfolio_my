"use client";

import { useState } from "react";
import Price from "./Price";
import { layers } from "./freelanceCatalog";

/* Additional services: pick a goal, see what serves it and what it costs. */

export default function ServiceGoals() {
  const [active, setActive] = useState(0);
  return (
    <div className="fl-goals">
      <div className="fl-goal-list">
        {layers.map((l, i) => (
          <button
            key={l.name}
            type="button"
            className="fl-goal"
            aria-expanded={i === active}
            aria-controls={`goal-${i}`}
            onClick={() => setActive(i)}
          >
            <span className="fl-goal-n">{l.name}</span>
            <span className="fl-goal-l">{l.line}</span>
          </button>
        ))}
      </div>
      {layers.map((l, i) => (
        <ul key={l.name} id={`goal-${i}`} className="fl-goal-items" hidden={i !== active}>
          {l.services.map((s) => (
            <li key={s.name} data-intl-only={s.intlOnly || undefined}>
              <div>
                <p className="fl-goal-name">{s.name}</p>
                <p className="fl-goal-b">{s.body}</p>
              </div>
              <div className="fl-goal-price">
                <Price from={s.from} monthly={s.monthly} fromUsd={s.fromUsd} monthlyUsd={s.monthlyUsd} />
                <span>{s.days ?? "Ongoing"}</span>
              </div>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
