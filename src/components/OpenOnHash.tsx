"use client";

import { useEffect } from "react";

/* Opens a folded <details> when the page is reached by its #id, or
   when any link to that #id is clicked. Browsers scroll to a closed
   <details> but leave it shut, so a "See packages" link would land
   the visitor on a bar and still make them find the toggle. */
export default function OpenOnHash({ id }: { id: string }) {
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    if (location.hash === `#${id}`) open();

    const onHash = () => {
      if (location.hash === `#${id}`) open();
    };
    // A click on a link to the hash already in the URL fires no
    // hashchange, so links are handled directly as well.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(`a[href="#${id}"]`);
      if (a) open();
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [id]);

  return null;
}
