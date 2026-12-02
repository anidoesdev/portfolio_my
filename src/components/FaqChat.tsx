"use client";

import { useEffect, useRef, useState } from "react";

/* Questions as a conversation: tap one and the answer arrives as a
   message. The answers are written in advance and the header says so,
   so nobody takes it for a live chat. */

type Faq = { q: string; a: string };

const THINK_MS = 650;

export default function FaqChat({ faqs }: { faqs: Faq[] }) {
  const [asked, setAsked] = useState<number[]>([0]);
  const [thinking, setThinking] = useState(false);
  const thread = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!thinking) return;
    const t = window.setTimeout(() => setThinking(false), THINK_MS);
    return () => window.clearTimeout(t);
  }, [thinking, asked]);

  /* Scrolls the thread itself, never the page. */
  useEffect(() => {
    const el = thread.current;
    if (el && started.current) el.scrollTop = el.scrollHeight;
  }, [asked, thinking]);

  function ask(i: number) {
    started.current = true;
    setAsked((a) => [...a.filter((x) => x !== i), i]);
    setThinking(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  return (
    <div className="fl-chat">
      <ul className="fl-chat-qs" aria-label="Questions">
        {faqs.map((f, i) => (
          <li key={f.q}>
            <button type="button" className="fl-chat-q" data-asked={asked.includes(i) || undefined} onClick={() => ask(i)}>
              {f.q}
            </button>
          </li>
        ))}
      </ul>

      <div className="fl-chat-side">
        <p className="fl-chat-head">Answers written by Anika, not a live chat</p>
        <div className="fl-chat-thread" ref={thread} role="log" aria-label="Answers" tabIndex={0}>
          {asked.map((i, n) => {
            const last = n === asked.length - 1;
            return (
              <div key={i} className="fl-chat-pair">
                <p className="fl-msg" data-from="you">
                  {faqs[i].q}
                </p>
                {last && thinking ? (
                  <p className="fl-msg fl-msg-dots" data-from="me" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </p>
                ) : (
                  <p className="fl-msg" data-from="me">
                    {faqs[i].a}
                  </p>
                )}
              </div>
            );
          })}
          {/* Questions not asked yet, already in the HTML but hidden.
              Search engines index the answers without having to click,
              and asking one moves it up into the thread above. */}
          {faqs.map((f, i) =>
            asked.includes(i) ? null : (
              <div key={i} className="fl-chat-pair" hidden>
                <p className="fl-msg" data-from="you">
                  {f.q}
                </p>
                <p className="fl-msg" data-from="me">
                  {f.a}
                </p>
              </div>
            ),
          )}
        </div>
        <p className="fl-chat-foot">
          Something else? <a href="#book">Ask me on a strategy call</a>
        </p>
      </div>
    </div>
  );
}
