"use client";

import { useEffect } from "react";

/** Wires the All / News / Guides / Projects buttons on the Insights page to show/hide cards. */
export default function InsightsFilter() {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter]"));
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-cat]"));
    const handlers = buttons.map((b) => {
      const onClick = () => {
        const f = b.dataset.filter;
        buttons.forEach((x) => {
          const on = x === b;
          x.setAttribute("aria-pressed", on ? "true" : "false");
          x.style.background = on ? "linear-gradient(270deg, #FA5674 0%, #6065D4 100%)" : "transparent";
          x.style.color = "#FFFFFF";
          x.style.border = on ? "0" : "1px solid #3C5A78";
          x.style.fontWeight = on ? "600" : "500";
        });
        cards.forEach((c) => {
          c.style.display = f === "all" || c.dataset.cat === f ? "" : "none";
        });
      };
      b.addEventListener("click", onClick);
      return onClick;
    });
    return () => buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
  }, []);
  return null;
}
