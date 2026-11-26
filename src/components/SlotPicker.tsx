"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* The phone version of the booking calendar. Cal.com's own embed turns
   into one long column of times on a narrow screen, so here the free
   slots come straight from Cal.com's public slots API and are laid out
   compactly: a row of days, then the times five at a time, paged with
   the arrows or by swiping. Picking a time opens Cal.com on that exact
   slot, where the visitor only types a name and an email. */

const USERNAME = "anidoesdev";
const EVENT = "15min";
const BOOK_URL = `https://cal.com/${USERNAME}/${EVENT}`;
const DAYS_AHEAD = 21;
const PER_PAGE = 5;

type Slots = Record<string, { start: string }[]>;

function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function SlotPicker() {
  const [tz, setTz] = useState("UTC");
  const [slots, setSlots] = useState<Slots | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setTz(zone);
    const start = new Date();
    const end = new Date(start.getTime() + DAYS_AHEAD * 864e5);
    const q = new URLSearchParams({
      username: USERNAME,
      eventTypeSlug: EVENT,
      start: isoDate(start),
      end: isoDate(end),
      timeZone: zone,
    });
    fetch(`https://api.cal.com/v2/slots?${q}`, { headers: { "cal-api-version": "2024-09-04" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: { data?: Slots }) => {
        const data = json.data ?? {};
        setSlots(data);
        setDay(Object.keys(data).sort().find((k) => data[k].length) ?? null);
      })
      .catch(() => setFailed(true));
  }, []);

  const days = useMemo(
    () => (slots ? Object.keys(slots).sort().filter((k) => slots[k].length) : []),
    [slots],
  );
  const times = day && slots ? slots[day] : [];
  const pages = useMemo(() => {
    const out: { start: string }[][] = [];
    for (let i = 0; i < times.length; i += PER_PAGE) out.push(times.slice(i, i + PER_PAGE));
    return out;
  }, [times]);

  /* A new day starts back on its first page. */
  useEffect(() => {
    setPage(0);
    setPicked(null);
    track.current?.scrollTo({ left: 0 });
  }, [day]);

  const dayLabel = (key: string) => {
    const d = new Date(`${key}T12:00:00`);
    return {
      wd: d.toLocaleDateString(undefined, { weekday: "short" }),
      dm: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }),
    };
  };
  const timeLabel = (iso: string) =>
    new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", timeZone: tz });

  function go(to: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(pages.length - 1, to));
    const target = el.children[next] as HTMLElement | undefined;
    el.scrollTo({ left: target ? target.offsetLeft - el.offsetLeft : 0, behavior: "smooth" });
    setPage(next);
  }

  /* Pages are a track width apart plus the gap between them. */
  function onScroll() {
    const el = track.current;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el) return;
    const step = second ? second.offsetLeft - (el.children[0] as HTMLElement).offsetLeft : el.clientWidth;
    setPage(Math.round(el.scrollLeft / step));
  }

  const bookHref = picked && day
    ? `${BOOK_URL}?${new URLSearchParams({ month: day.slice(0, 7), date: day, slot: new Date(picked).toISOString() })}`
    : BOOK_URL;

  if (failed) {
    return (
      <div className="fl-slots fl-slots-msg">
        <p>Couldn&apos;t load the times here.</p>
        <a className="fl-slots-book" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
          Open the booking page <span aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  if (!slots) {
    return (
      <div className="fl-slots fl-slots-msg" aria-busy="true">
        <p>Loading free times…</p>
      </div>
    );
  }

  if (!days.length) {
    return (
      <div className="fl-slots fl-slots-msg">
        <p>No free times in the next three weeks.</p>
        <a className="fl-slots-book" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
          See the full calendar <span aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  return (
    <div className="fl-slots">
      <p className="fl-slots-label">Pick a day</p>
      <div className="fl-days" role="listbox" aria-label="Day">
        {days.map((k) => {
          const { wd, dm } = dayLabel(k);
          return (
            <button
              key={k}
              type="button"
              role="option"
              aria-selected={k === day}
              className="fl-day"
              onClick={() => setDay(k)}
            >
              <span className="fl-day-wd">{wd}</span>
              <span className="fl-day-dm">{dm}</span>
            </button>
          );
        })}
      </div>

      <div className="fl-slots-bar">
        <p className="fl-slots-label">
          Pick a time <span className="fl-slots-count">· {times.length} free</span>
        </p>
        {pages.length > 1 && (
          <div className="fl-pager">
            <button
              type="button"
              className="fl-pager-btn"
              aria-label="Earlier times"
              disabled={page === 0}
              onClick={() => go(page - 1)}
            >
              ◂
            </button>
            <span className="fl-pager-n" aria-live="polite">
              {page + 1}/{pages.length}
            </span>
            <button
              type="button"
              className="fl-pager-btn"
              aria-label="Later times"
              disabled={page >= pages.length - 1}
              onClick={() => go(page + 1)}
            >
              ▸
            </button>
          </div>
        )}
      </div>

      <div className="fl-times-track" ref={track} onScroll={onScroll}>
        {pages.map((group, i) => (
          <div key={i} className="fl-times-page" aria-hidden={i !== page || undefined}>
            {group.map((s) => (
              <button
                key={s.start}
                type="button"
                className="fl-time"
                aria-pressed={picked === s.start}
                tabIndex={i === page ? 0 : -1}
                onClick={() => setPicked(s.start)}
              >
                {timeLabel(s.start)}
              </button>
            ))}
          </div>
        ))}
      </div>

      <p className="fl-slots-tz">
        15 min · times in {tz.replace("Calcutta", "Kolkata").replace(/_/g, " ")}
      </p>

      <a
        className="fl-slots-book"
        data-ready={picked ? true : undefined}
        href={bookHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        {picked && day
          ? <>Book {dayLabel(day).wd} {dayLabel(day).dm}, {timeLabel(picked)} <span aria-hidden="true">▸</span></>
          : <>Choose a time above</>}
      </a>
    </div>
  );
}
