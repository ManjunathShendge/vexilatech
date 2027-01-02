/**
 * Lead-source attribution and analytics events, client-side only.
 *
 * - Touches: the first and the latest acquisition source (UTM tags or external referrer) and the landing
 *   page, kept in localStorage and sent with an enquiry so each lead records where it came from.
 * - Events: pushed to window.dataLayer only when a tag manager has created it. Nothing is loaded or sent
 *   otherwise. Never pass personal details (names, emails, phone numbers, messages) or entered figures.
 */

export type Touch = {
  source: string;
  medium: string;
  campaign?: string;
  content?: string;
  term?: string;
  landing: string;
  at: string;
};

export type Attribution = { first?: Touch; last?: Touch };

const KEY = "vx-attribution";
const UTM = ["source", "medium", "campaign", "content", "term"] as const;
const clip = (s: string | null | undefined, n = 120) => (s ? s.slice(0, n) : undefined);

function read(): Attribution {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    return {};
  }
}

/** Records a touch when the visit arrived with UTM tags or from another site. Call once per page load. */
export function captureTouch() {
  const url = new URL(window.location.href);
  const p = url.searchParams;
  let touch: Touch | null = null;
  const at = new Date().toISOString();
  const landing = clip(url.pathname, 200)!;

  if (p.get("utm_source")) {
    const [source, medium, campaign, content, term] = UTM.map((k) => clip(p.get(`utm_${k}`)));
    touch = { source: source!, medium: medium ?? "(not set)", campaign, content, term, landing, at };
  } else if (document.referrer) {
    try {
      const ref = new URL(document.referrer);
      if (ref.hostname !== url.hostname) touch = { source: ref.hostname, medium: "referral", landing, at };
    } catch {
      /* malformed referrer */
    }
  }

  const stored = read();
  if (!touch && stored.first) return;
  touch ??= { source: "(direct)", medium: "(none)", landing, at };
  const next: Attribution = { first: stored.first ?? touch, last: touch.source === "(direct)" && stored.last ? stored.last : touch };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: attribution is best-effort */
  }
}

export const getAttribution = (): Attribution => (typeof window === "undefined" ? {} : read());

type Params = Record<string, string | number | boolean | undefined>;

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (!Array.isArray(dl)) return;
  dl.push({ event, page_path: window.location.pathname, ...params });
}

/** Classifies a clicked link into a conversion event, or null. */
export function linkEvent(a: HTMLAnchorElement): [string, Params] | null {
  const href = a.getAttribute("href") ?? "";
  const location = a.closest("[data-cta-location]")?.getAttribute("data-cta-location") ?? a.closest("header,footer,main")?.tagName.toLowerCase();
  if (href.startsWith("mailto:")) return ["click_email", { cta_location: location }];
  if (href.startsWith("tel:")) return ["click_phone", { cta_location: location }];
  if (href.includes("wa.me/")) return ["click_whatsapp", { cta_location: location }];
  if (/calendly\.com|cal\.com/.test(href)) return ["consultation_click", { cta_location: location }];
  if (href.startsWith("/contact")) return ["click_primary_cta", { cta_location: location, cta_text: clip(a.textContent?.trim(), 60) }];
  return null;
}
