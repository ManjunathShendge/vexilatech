# Measurement plan

## What's implemented

`src/lib/attribution.ts` + `src/components/layout/Analytics.tsx`:

- **Lead source.** On the landing page the site records the first and the latest acquisition touch (UTM tags, or the referring domain) and the landing page, in `localStorage`. The contact form sends these, plus the on-site page the visitor came from, with the enquiry. They're stored in `enquiries.attribution` (after migration 0003) and shown in the notification email.
- **Events.** Pushed to `window.dataLayer` **only if a tag manager has created it**. Today nothing is installed, so nothing is sent anywhere.

| Event | Fires when | Parameters |
|---|---|---|
| `click_primary_cta` | Any link to `/contact…` is clicked | `cta_location`, `cta_text` |
| `click_email` / `click_phone` / `click_whatsapp` | mailto / tel / wa.me link clicked | `cta_location` |
| `consultation_click` | Calendly / Cal.com link clicked (**a click, not a booking**) | `cta_location` |
| `form_start` | Step 1 of the enquiry form completed | `form_id`, `service_id` |
| `form_submit_success`, `generate_lead` | Server confirmed the enquiry was accepted | `form_id`, `service_id` |
| `calculator_started` / `calculator_completed` | First edit / valid result shown after editing | `tool_id` only, **never the figures** |

All events also carry `page_path`. No names, emails, phone numbers, messages or entered figures are ever included. Add `data-cta-location="hero"` (or similar) to a wrapper to label CTA placement more precisely.

## Owner decisions needed

1. **Analytics tool.** Options: GA4 through GTM (consent banner needed for EU/UK visitors), or a cookieless option such as Cloudflare Web Analytics (free, no consent banner, but page views only and no custom events). Recommendation: turn on Cloudflare Web Analytics now; add GA4 with Consent Mode only if you need event-level funnels.
2. **`consultation_booked`.** Only send this from Calendly's own confirmation (a Calendly webhook, or its embed `event_scheduled` message). Don't infer it from a click.

## Funnel and where each stage is measured

| Stage | Source of truth |
|---|---|
| Impressions, clicks, queries | Search Console, Bing Webmaster Tools |
| Visits, engagement | Analytics tool (once chosen) |
| Enquiry | `enquiries` table (`created_at`, `attribution`) |
| Qualified lead | `enquiries.status = 'qualified'` (update manually) |
| Consultation | Calendly |
| Proposal → customer → revenue | **Not tracked yet.** Needs a CRM or a simple sheet keyed by enquiry id. Don't claim revenue attribution without it |

## Useful query (Supabase SQL editor)

```sql
select attribution->'last'->>'source' as source,
       attribution->'last'->>'medium' as medium,
       attribution->>'from' as from_page,
       count(*) as enquiries,
       count(*) filter (where status = 'qualified') as qualified
from enquiries
where created_at > now() - interval '90 days'
group by 1, 2, 3
order by enquiries desc;
```

## UTM convention for social and outreach

`utm_source` = platform (`linkedin`, `instagram`, `youtube`, `newsletter`), `utm_medium` = `social` / `email` / `referral`, `utm_campaign` = `yyyy-mm-topic` (e.g. `2027-01-missed-leads`), `utm_content` = post variant. Lowercase only.
