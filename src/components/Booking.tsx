"use client";

import { useEffect, useState } from "react";
import CalEmbed from "./CalEmbed";
import SlotPicker from "./SlotPicker";

/* Wide screens get Cal.com's full calendar; below 800px, where Cal
   would switch to a long single column of times, the compact picker
   takes over. The embed script is never loaded on a phone. */

const NARROW = "(max-width: 799px)";

export default function Booking() {
  const [narrow, setNarrow] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (narrow === null) return <div className="fl-cal" />;
  return narrow ? <SlotPicker /> : <CalEmbed />;
}
