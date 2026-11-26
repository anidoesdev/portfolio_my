"use client";

import { useEffect, useState } from "react";
import type { Currency } from "./freelanceCatalog";

/* A small ₹ / $ switch. The page has already picked a currency before
   paint (see CURRENCY_SCRIPT); this reads it and lets the visitor
   override it, remembered for their next visit. */

export default function CurrencyToggle() {
  const [cur, setCur] = useState<Currency | null>(null);

  /* There is a switch on each priced section; all of them follow the
     attribute, so flipping one flips the others. */
  useEffect(() => {
    const read = () =>
      setCur(document.documentElement.getAttribute("data-cur") === "usd" ? "usd" : "inr");
    read();
    window.addEventListener("fl-cur", read);
    return () => window.removeEventListener("fl-cur", read);
  }, []);

  function pick(next: Currency) {
    document.documentElement.setAttribute("data-cur", next);
    window.dispatchEvent(new Event("fl-cur"));
    try {
      localStorage.setItem("fl-cur", next);
    } catch {}
  }

  return (
    /* Labelled by region, not currency: $799 beside ₹12,000 should read
       as separate regional pricing, not a conversion that doesn't add up. */
    <div className="fl-cur" role="group" aria-label="Pricing region">
      {(["inr", "usd"] as const).map((c) => (
        <button
          key={c}
          type="button"
          className="fl-cur-opt"
          aria-pressed={cur === c}
          onClick={() => pick(c)}
        >
          {c === "inr" ? "India" : "International"}
        </button>
      ))}
    </div>
  );
}
