"use client";

import Image from "next/image";
import { useState } from "react";
import { builds } from "./freelanceWork";

/* Own systems on video: the cover and, once pressed, the YouTube player.
   Nothing from YouTube's player loads until then. */

function BuildLinks({ b }: { b: (typeof builds)[number] }) {
  return (
    <p className="fl-reel-links">
      {b.live && (
        <a href={b.live} target="_blank" rel="noopener noreferrer" aria-label={`Live: ${b.name}`}>
          Live <span aria-hidden="true">↗</span>
        </a>
      )}
      <a href={b.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo: ${b.name}`}>
        Demo <span aria-hidden="true">↗</span>
      </a>
      <a href={b.code} target="_blank" rel="noopener noreferrer" aria-label={`Code: ${b.name}`}>
        Code <span aria-hidden="true">↗</span>
      </a>
    </p>
  );
}

export default function OwnSystems() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const b = builds[active];
  const id = b.demo.split("/").pop();
  return (
    <div className="fl-reel">
      <div className="fl-reel-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={`${b.name} demo`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="fl-reel-play" aria-label={`Play the ${b.name} demo`} onClick={() => setPlaying(true)}>
            <Image src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`} alt="" fill sizes="(min-width: 900px) 620px, 100vw" />
            <span className="fl-reel-btn" aria-hidden="true">
              ▶
            </span>
          </button>
        )}
      </div>
      <ul className="fl-reel-list">
        {builds.map((x, i) => (
          <li key={x.name} data-on={i === active || undefined}>
            {/* A real heading per system, like every other section; the
                button inside keeps it the control it was. */}
            <h3 className="fl-reel-h">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setPlaying(false);
                }}
              >
                <span className="fl-reel-name">{x.name}</span>
                <span className="fl-reel-line">{x.line}</span>
              </button>
            </h3>
            {i === active && (
              <div className="fl-reel-more">
                <ul className="fl-tier-list">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <BuildLinks b={x} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
