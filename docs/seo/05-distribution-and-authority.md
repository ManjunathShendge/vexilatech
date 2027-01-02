# Distribution and authority plan

These are drafts and recommendations only. No accounts are created, nothing is posted and no one is contacted without the owner's approval.

## Weekly content mix

| Day | Theme | Example (week 1: real estate, healthcare, e-commerce) |
|---|---|---|
| Mon | Business problem + article | "Why property leads go cold," linking to `/industries/real-estate` |
| Tue | Industry post (LinkedIn) | Three questions to ask before building a clinic website |
| Wed | Demo | Screen recording of the calculator. Label sample numbers |
| Thu | Verified project | Orelp: what a 350k-row migration involves (rows, not listings) |
| Fri | ROI / cost | "60 missed enquiries a month": walk through the calculator's upper bound vs a 50% scenario |
| Sat | Tool walkthrough | Calculator sensitivity table |
| Sun | Founder / engineering lesson | A migration lesson, behind the scenes |

Rotate industries: week 2 education, retail, professional services; week 3 travel, fitness, startups; week 4 logistics, e-commerce, local businesses.

**Post template:** a specific customer problem → a truthful hook → the solution shown on screen → why it matters commercially → one CTA with a UTM-tagged link (see `04-measurement.md`). Label illustrative examples. No engagement bait, invented numbers or guarantees.

## Authority opportunity tracker

| Website | Type | Relevance | Recommended contribution | Target page | Status |
|---|---|---|---|---|---|
| Google Business Profile | Listing | High, if eligible | Check eligibility first: a service-area business without a public address is allowed; a virtual office is not | `/` | Not started: eligibility check |
| Bing Places | Listing | Medium | Import from GBP once live | `/` | Not started |
| LinkedIn company page | Profile | High | Create a company page matching `site.description` exactly | `/about` | Owner to create |
| Clutch | Directory + reviews | High (B2B buyers) | Profile, then ask past clients for genuine reviews | `/work` | Not started |
| GoodFirms | Directory | Medium | Profile | `/services` | Not started |
| GitHub | Technical proof | Medium | Publish the Custom JSON Builder as open source, if suitable | `/work/custom-json-builder` | Owner decision |
| Dev.to / Hashnode | Community | Medium | Cross-post the migration article with a canonical link back to the site | `/insights/migrating-350k-rows-wordpress-to-supabase` | Not started |
| Supabase / Next.js community showcases | Technology partner listings | Medium | Submit Orelp, with the client's permission | `/work/orelp` | Needs client approval |
| Client websites | Referral | High | "Site by Vexila Tech" credit link, only where the client agrees | `/work/<slug>` | Ask per client |

Avoid: paid link packages, PBNs, link exchanges, fake reviews, mass guest posts and low-quality directories.

## Entity consistency

Use the same name, description, founder, email (hello@vexilatech.com) and phone (+91 81809 50332) everywhere. Once the LinkedIn company page and Clutch profile exist, add their URLs to `site.social` in `src/config/site.ts`. They flow into the Organization `sameAs` automatically.
