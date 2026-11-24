"use client";

import { useEffect, useRef } from "react";

/* Cal.com's inline embed, loaded the way their own snippet does it: a
   tiny queueing stub on window.Cal, then embed.js from their CDN, which
   drains the queue and mounts the booking calendar into the element.

   The stub is written out rather than pulled in from @calcom/embed-react
   so the page carries no extra dependency for one widget. */

const CAL_LINK = "anidoesdev/15min";
const NAMESPACE = "15min";
const EMBED_SRC = "https://app.cal.com/embed/embed.js";

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

function installStub() {
  if (window.Cal) return;

  const push = (target: { q?: unknown[] }, args: unknown) => {
    target.q = target.q || [];
    target.q.push(args);
  };

  const cal: CalFn = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const s = document.createElement("script");
      s.src = EMBED_SRC;
      s.async = true;
      document.head.appendChild(s);
      cal.loaded = true;
    }
    if (args[0] === "init") {
      const namespace = args[1];
      if (typeof namespace === "string") {
        const api = function (...a: unknown[]) {
          push(api as { q?: unknown[] }, a);
        } as CalFn;
        cal.ns![namespace] = cal.ns![namespace] || api;
        push(cal.ns![namespace] as { q?: unknown[] }, args);
        push(cal, ["initNamespace", namespace]);
      } else {
        push(cal, args);
      }
      return;
    }
    push(cal, args);
  };

  window.Cal = cal;
}

export default function CalEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  /* Strict Mode mounts effects twice in development; mounting the
     calendar twice would stack two iframes in the same box. */
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current || !ref.current) return;
    mounted.current = true;

    installStub();
    const Cal = window.Cal!;
    Cal("init", NAMESPACE, { origin: "https://cal.com" });

    const ns = Cal.ns![NAMESPACE];
    ns("inline", {
      elementOrSelector: ref.current,
      calLink: CAL_LINK,
      config: { layout: "month_view", theme: "dark" },
    });
    /* Dark theme with see-through surfaces: the photograph behind the
       section shows through the calendar, and the frame around it
       (.fl-cal-frame) does the frosting. */
    ns("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: {
        dark: {
          "cal-brand": "#b9e26a",
          "cal-brand-emphasis": "#cdee8f",
          "cal-brand-text": "#16281c",
          "cal-bg": "transparent",
          "cal-bg-muted": "rgba(255, 253, 246, 0.06)",
          "cal-bg-subtle": "rgba(255, 253, 246, 0.08)",
          "cal-bg-emphasis": "rgba(255, 253, 246, 0.14)",
          "cal-border": "rgba(255, 253, 246, 0.16)",
          "cal-border-subtle": "rgba(255, 253, 246, 0.1)",
          "cal-border-booker": "rgba(255, 253, 246, 0.16)",
        },
      },
    });
  }, []);

  return <div ref={ref} className="fl-cal" />;
}
