# Website audit — vexilatech.com

Audited 2 January 2027 against the live site and a fresh static build (`out/`).
**Verified** = checked directly (HTTP response, built HTML, Cloudflare zone API). **Needs evidence** = requires access or data we don't have yet.

## Priority key

- **P0** critical technical or indexing issue
- **P1** high-impact ranking or conversion opportunity
- **P2** content and authority improvement
- **P3** long-term growth

## Site-wide findings

| # | Issue | Evidence | Priority | Status |
|---|---|---|---|---|
| 1 | `http://vexilatech.com/` returns **200**, not a redirect | `curl` 200; zone setting `always_use_https = off`. Search Console lists both http and https homepages | P0 | **Done 2 Jan 2027**: Always Use HTTPS on. `http://` → 301 → `https://`, path and query kept |
| 2 | `www.vexilatech.com` serves a duplicate copy (200) | `curl` 200 on http and https www; no redirect rules in the zone | P0 | **Done 2 Jan 2027**: Single Redirect rule `www` → `https://vexilatech.com` + path, 301, query string kept; one hop even from `http://www` |
| 3 | Trailing-slash URLs redirect with **307** (temporary) | `/services/` → 307 → `/services`. Comes from Workers static assets `html_handling: auto-trailing-slash` | P2 | Open. Canonicals and sitemap already use no-slash URLs, so the impact is low. Fixing it needs a redirect rule (`/(.+)/$` → `/$1`, 301) rather than a Worker |
| 4 | HSTS off | Zone `security_header` disabled | P2 | Recommend enabling **after** #1 is stable for a week (start with max-age 1 day, no preload) |
| 5 | Industry pages existed only as one explorer with no indexable URL per industry | Only `/industries` in sitemap | P1 | **Done**: 10 pages at `/industries/<slug>` |
| 6 | No `/tools` section or lead magnet | — | P1 | **Done**: `/tools`, `/tools/missed-lead-revenue-calculator` |
| 7 | Enquiries had no lead source (page, referrer, campaign) | `enquiries` table had no source column | P1 | **Done** in code. **Owner action**: run `supabase/migrations/0003_enquiries_attribution.sql` (the form keeps working until you do; source is just not stored) |
| 8 | Positioning and `areaServed` limited to US/UK/Europe | `site.description`, homepage description | P1 | **Done**: global wording, based only on verified client locations (India, UAE, UK, US) |
| 9 | Case-study titles up to 105 characters; descriptions cut mid-word (`summary.slice(0,158)`) | Build audit | P1 | **Done**: `Name: Industry Case Study`, sentence/word-safe trimming |
| 10 | Article titles 88–95 characters, descriptions 181–197 | Build audit | P2 | **Done**: optional `seo` title/description per post; H1 unchanged |
| 11 | Article schema: `dateModified` always equal to publish date; author not linked to a Person entity | `lib/schema.tsx` | P2 | **Done**: `updated` field, founder `Person` with `@id`, linked from Organization and articles |
| 12 | Sitemap had no `lastmod` for anything except posts, and no industry/tool URLs | `sitemap.ts` | P2 | **Done**: industries and tools added; lastmod only where a real content date exists (not the build date) |
| 13 | `Host:` directive in robots.txt (Yandex-only, ignored by Google and Bing) | robots.txt | P3 | **Done**: removed; AI crawler policy documented in `robots.ts` |
| 14 | No analytics at all | No GA4/GTM/Clarity in code | P1 | Event layer **done** (pushes to `dataLayer` only if a tag manager exists). **Owner decision**: which analytics tool, and its ID. See `04-measurement.md` |
| 15 | WhatsApp and booking links depend on `NEXT_PUBLIC_WHATSAPP` / `NEXT_PUBLIC_BOOKING_URL` build variables | `config/site.ts` | P1 | **Needs evidence**: confirm both are set in Cloudflare build variables (the 30-min Calendly link appears on the live site, so booking is set) |
| 16 | Real-user Core Web Vitals | No CrUX data yet (new site, low traffic) | P2 | **Needs evidence**: check PageSpeed Insights / Search Console CWV once there's enough traffic. Lab checks are not field data |
| 17 | `/terms` description is 58 characters; `/privacy` title 28 | Build audit | P3 | Open, low value |
| 18 | `/locations/*` descriptions 181–187 characters; Europe title 73 | Build audit | P3 | Open. Will be truncated in results, but the start reads well |
| 19 | Service page titles carry "US and European" wording | e.g. website-development, web-application-development | P2 | Open. **Owner decision**: keep the US/EU focus on these titles, or move to global wording like the rest of the site |

## Checks that passed (verified in the build)

- All 55 indexable pages: exactly one `<h1>`, self-referencing absolute canonical, `og:url` equal to the canonical, valid JSON-LD.
- No orphan pages: every page gets at least one internal link.
- No accidental `noindex`. `robots.txt` allows everything except `/api/`.
- 404s return a real 404 status (`/nope` → 404), not a soft 404.
- Content is statically rendered HTML. Reveal animations are gated on a `js` class, so content isn't hidden from non-JS crawlers.
- FAQ content is in native `<details>`, so it's in the HTML and keyboard-accessible.

## URL inventory

Titles include the ` | Vexila Tech` suffix. Lengths are from the build after the fixes above.

| URL | Type | Primary intent | Title len | Priority notes |
|---|---|---|---|---|
| `/` | Home | Brand, "software development company" | 66 | Title over 60; brand-first, acceptable |
| `/services` | Hub | Compare services | 52 | — |
| `/services/<14 slugs>` | Service | Commercial, "X development company" | 45–73 | #19 |
| `/industries` | Hub | "software for <industry>" | 46 | Now links to all 10 guides |
| `/industries/<10 slugs>` | Industry (new) | "<industry> website/software development" | 52–64 | Review copy before publishing |
| `/locations/united-states`, `/locations/europe` | Market | "software development company for US/EU businesses" | 60–73 | Not doorway pages: each has its own time-zone, compliance and working-model content |
| `/work` | Portfolio hub | Proof | 48 | — |
| `/work/<14 slugs>` | Case study / project | Proof, long tail | 43–70 | Classification shown on every card |
| `/ai-solutions` | Hub | "AI automation for business" | 65 | — |
| `/insights`, `/insights/<3 slugs>` | Articles | Informational | 53–63 | Only 3 articles; see backlog |
| `/tools`, `/tools/missed-lead-revenue-calculator` | Tool (new) | "missed lead cost", "lead follow-up ROI" | 49–63 | — |
| `/about`, `/contact`, `/privacy`, `/terms` | Company/legal | — | 28–57 | — |

## Keyword cannibalisation watch

- `/services/chatbot-development` vs `/services/ai-bot-development` vs `/services/ai-agent-development`: intents differ (the comparison table on each page explains how) but watch Search Console for one query ranking on two URLs.
- `/services/seo` vs `/services/geo` vs `/insights/what-is-generative-engine-optimization`: service pages target "hire", the article targets "what is".
- `/industries/e-commerce` vs `/work/sanjay-kohlu-wale`: industry page targets "e-commerce development", case study targets proof queries. The industry page links to the case study.
