"use client";

import { useEffect } from "react";
import { captureTouch, linkEvent, track } from "@/lib/attribution";

/**
 * Records the lead-source touch for this visit (once, on the landing page; client-side navigations keep
 * the original referrer, so re-capturing would misattribute) and forwards conversion clicks to the
 * dataLayer, if one exists. Renders nothing.
 */
export function Analytics() {
  useEffect(() => {
    captureTouch();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      const ev = linkEvent(a);
      if (ev) track(...ev);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
