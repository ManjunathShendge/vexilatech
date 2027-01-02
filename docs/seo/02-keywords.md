# Keyword research and URL mapping

Last updated 2 January 2027.

## Data available

| Source | Status |
|---|---|
| Google Search Console | Export dated 2 Jan 2027, data for 30–31 Dec 2026 only: 1 click, 3 impressions, one query (`vexila`, position 3). Countries: India (2 impressions), US (1). Pages: `http://vexilatech.com/` (1) and `https://vexilatech.com/` (2) |
| Keyword Planner, Ahrefs, Semrush | **Not available** in this session (Semrush connector needs authorising) |
| Bing Webmaster Tools | Verified (`BingSiteAuth.xml`); no data reviewed |

**The baseline is too small to support any trend, CTR or gap conclusion.** The only finding it supports is the http/https duplicate (audit #1). Search volume and difficulty below are **Not verified** until a keyword tool is connected.

## Opportunity scoring model

Score = 0.30 × business relevance + 0.25 × commercial intent + 0.15 × project evidence + 0.15 × ranking feasibility + 0.10 × verified demand + 0.05 × existing ranking. Each factor is rated 1–5.

With no verified demand or ranking data, those two factors (15% of the weight) are excluded and the other four are renormalised over the remaining 85%. **Every score below is provisional.** Re-score once Search Console has about 8 weeks of data and a keyword tool is connected.

## Keyword-to-URL map

R = relevance, I = intent, E = evidence, F = feasibility (1–5). Score = provisional, out of 5.

| Keyword cluster | Intent / funnel | Target URL | R | I | E | F | Score | Content gap |
|---|---|---|---|---|---|---|---|---|
| vexila, vexila tech | Branded | `/` | 5 | 4 | 5 | 5 | 4.7 | Fix http/www duplicates (P0) |
| real estate portal / property marketplace development | Commercial, BOFU | `/industries/real-estate` | 5 | 5 | 5 | 3 | 4.6 | None. Orelp case study is strong proof |
| WordPress to Next.js / Supabase migration | Commercial | `/work/orelp` + migration article | 4 | 4 | 5 | 4 | 4.2 | Could become a service section |
| e-commerce website development for D2C brands, Razorpay integration | Commercial | `/industries/e-commerce` | 5 | 5 | 5 | 2 | 4.3 | Article: "Shopify vs custom e-commerce" |
| pincode delivery check ecommerce | Long-tail, MOFU | `/work/sanjay-kohlu-wale` → future article | 4 | 3 | 5 | 4 | 3.9 | How-to article (backlog #34) |
| custom CRM development (company / cost) | Commercial | `/services/crm-development` | 5 | 5 | 3 | 2 | 3.9 | Cost guide article |
| AI agent development company | Commercial | `/services/ai-agent-development` | 5 | 5 | 2 | 2 | 3.7 | Needs real project proof; the current demo is labelled a simulation |
| WhatsApp chatbot / WhatsApp automation for business | Commercial | `/services/chatbot-development` | 5 | 5 | 2 | 3 | 3.9 | A dedicated WhatsApp page only if the owner confirms WhatsApp Business API delivery experience |
| missed lead cost / lead follow-up ROI calculator | Tool, MOFU | `/tools/missed-lead-revenue-calculator` | 4 | 3 | 3 | 4 | 3.5 | — |
| exam practice / mock test platform development | Commercial | `/industries/education` | 4 | 4 | 5 | 4 | 4.2 | — |
| doctor / surgeon website design | Commercial | `/industries/healthcare` | 4 | 4 | 4 | 3 | 3.8 | Don't target clinic management software without proof |
| website development cost in India | Pricing, MOFU | future article | 5 | 4 | 2 | 2 | 3.5 | Needs owner-approved price ranges. **Don't publish invented prices** |
| outsource software development to India | Commercial, international | `/locations/*` + future article | 5 | 4 | 3 | 2 | 3.7 | Article (backlog #51) |
| software development company for US businesses | Commercial | `/locations/united-states` | 5 | 5 | 3 | 1 | 3.6 | Very competitive |
| generative engine optimisation | Informational | `/insights/what-is-generative-engine-optimization` | 4 | 2 | 3 | 4 | 3.2 | — |
| chatbot vs AI agent | Informational | `/insights/chatbot-vs-ai-agent-vs-agentic-platform` | 4 | 2 | 3 | 4 | 3.2 | — |
| MVP / SaaS development for startups | Commercial | `/industries/startups-saas`, `/services/saas-development` | 5 | 5 | 3 | 2 | 3.9 | Watch for cannibalisation between the two |

## Search Console review routine (from week 4 onwards)

Use **Performance → Search results, filtered by page**, so each query is tied to its ranking URL. Separate query and page exports don't map queries to URLs.

- **A. Ranking without dedicated content**: queries with impressions whose URL only mentions the topic in passing. Expand the page first; create a new page only if the intent is clearly different.
- **B. Quick wins**: relevant queries at positions 4–20. Check the title, missing sections and internal links.
- **C. Low CTR**: compare a page's CTR with other queries at a similar position and device, not with a universal target.
- **D. Cannibalisation**: one query showing two URLs over time. See the watch list in `01-audit.md`.
- **E. Decline**: compare equal periods of at least 28 days each, and account for seasonality.
- **F. Emerging**: new queries with rising impressions. Add them to `03-content-backlog.md`.
