import type { Location } from "./types";

export const locations: Location[] = [
  {
    slug: "united-states",
    market: "US",
    name: "United States",
    seo: {
      title: "Software Development Company for US Businesses",
      description:
        "Websites, web apps, SaaS products and AI agents for US businesses and startups. Morning overlap with Eastern time, USD quotes, accessible and privacy-aware builds, and code you own.",
    },
    hero: {
      eyebrow: "For US businesses",
      title: "Software for US teams,\nbuilt while you sleep.",
      italic: "built while you sleep.",
      lede: "Websites, web applications, SaaS products and AI agents for US businesses and startups. Calls in your morning, progress waiting for you the next day, and code that lives in your repository from the first commit.",
    },
    zones: [
      { label: "Vexila Tech", city: "Bengaluru · IST", utcOffset: 5.5, start: 13, end: 22, self: true },
      { label: "East Coast", city: "New York · ET", utcOffset: -5, start: 9, end: 17 },
      { label: "West Coast", city: "San Francisco · PT", utcOffset: -8, start: 9, end: 17 },
    ],
    overlapNote:
      "Live overlap with the East Coast every weekday morning (around 9:00–11:30 a.m. ET). West Coast teams get a written update at the start of their day and calls booked in their early morning. Times move by an hour when US clocks change.",
    working: [
      {
        title: "Your morning is our evening",
        body: "Standups, demos and decisions happen in the East Coast morning. Work continues after your day ends, so feedback you leave in the afternoon is usually answered by the next morning.",
      },
      {
        title: "Quotes in US dollars",
        body: "Fixed-scope quotes and milestone-based payments in USD, agreed in writing before work starts. You see exactly what each milestone delivers and what it costs.",
      },
      {
        title: "Written updates, not status meetings",
        body: "A short written update at the end of each working day, a preview link for anything visual, and a demo at each milestone. Slack, email or your project tool — whichever you already use.",
      },
      {
        title: "You own everything",
        body: "Code goes into your GitHub or GitLab, hosting and third-party accounts are set up in your name, and documentation is written as we go. Nothing is held back at handover.",
      },
    ],
    compliance: {
      eyebrow: "Built for the US market",
      title: "Accessible, private\nand ready to scale.",
      italic: "ready to scale.",
      lede: "The things US buyers, lawyers and investors ask about are handled in the build, not bolted on afterwards.",
      items: [
        {
          title: "Accessibility to WCAG 2.2 AA",
          body: "Semantic HTML, keyboard navigation, focus states, colour contrast and screen-reader labels — the standard US courts point to in ADA website cases.",
        },
        {
          title: "Privacy-aware forms and analytics",
          body: "Only the data you need, clear consent, honeypot spam protection instead of intrusive trackers, and privacy pages that match what the site actually collects — with state privacy laws such as California's CCPA/CPRA in mind.",
        },
        {
          title: "Payments and subscriptions",
          body: "Stripe checkout, subscriptions, invoices and webhooks for e-commerce and SaaS, with sales tax handled through Stripe Tax where you need it.",
        },
        {
          title: "Infrastructure in US regions",
          body: "Databases and servers deployed in US regions on Supabase, Vercel, Cloudflare or AWS, so your customers get fast responses and your data stays where you expect it.",
        },
      ],
    },
    services: ["web-application-development", "saas-development", "ai-agent-development", "website-development", "custom-software-development", "geo"],
    regionProjects: ["matthew-freeman-music"],
    moreProjects: ["orelp", "sanjay-kohlu-wale"],
    faqs: [
      {
        q: "Can you work in our time zone?",
        a: "We overlap with the US East Coast every weekday morning, roughly 9:00 to 11:30 a.m. Eastern. West Coast clients get a written update at the start of their day and calls scheduled in their early morning. Most day-to-day communication is written, so the time difference rarely slows anything down.",
      },
      {
        q: "How do contracts and payments work?",
        a: "Each project starts with a written scope, timeline and fixed price in US dollars, split into milestones. You pay per milestone as work is delivered and approved. Ongoing support and smaller changes can be billed monthly.",
      },
      {
        q: "Who owns the code and intellectual property?",
        a: "You do. The code is committed to a repository you own, accounts are created in your name, and all rights transfer to you on payment. We are happy to sign an NDA before you share details.",
      },
      {
        q: "Is it risky to work with a team outside the US?",
        a: "The usual risks are poor communication, unclear scope and losing access to your own code. We address each one directly: written scope and fixed prices, daily written updates with preview links, and your code in your repository from day one.",
      },
      {
        q: "Do you build for US accessibility and privacy requirements?",
        a: "Yes. Sites and apps are built to WCAG 2.2 AA accessibility, and forms, analytics and privacy pages are designed with US state privacy laws such as the CCPA/CPRA in mind. We are not lawyers, so we recommend your counsel reviews your privacy policy and terms.",
      },
    ],
  },
  {
    slug: "europe",
    market: "European",
    name: "UK and Europe",
    seo: {
      title: "Software Development Company for UK and European Businesses",
      description:
        "Websites, web apps, SaaS products and AI agents for businesses in the UK and Europe. A full working day of overlap, GDPR-aware builds, EU data regions, EUR or GBP quotes and code you own.",
    },
    hero: {
      eyebrow: "For UK & European businesses",
      title: "Software for European teams,\nin your working day.",
      italic: "in your working day.",
      lede: "Websites, web applications, SaaS products and AI agents for businesses in the UK and Europe. Most of your working day overlaps ours, data stays in EU regions, and GDPR is part of the build from the start.",
    },
    zones: [
      { label: "Vexila Tech", city: "Bengaluru · IST", utcOffset: 5.5, start: 11, end: 20, self: true },
      { label: "United Kingdom", city: "London · GMT", utcOffset: 0, start: 9, end: 17 },
      { label: "Central Europe", city: "Berlin · CET", utcOffset: 1, start: 9, end: 17 },
    ],
    overlapNote:
      "Around five to six hours of live overlap every weekday: roughly 9:00 a.m. to 2:30 p.m. in London and 9:00 a.m. to 3:30 p.m. in Berlin, Paris and Amsterdam. Times move by an hour when European clocks change.",
    working: [
      {
        title: "Most of your day overlaps ours",
        body: "Calls, reviews and quick questions happen in real time during your morning and early afternoon — there is no waiting until tomorrow for a simple answer.",
      },
      {
        title: "Quotes in euros or pounds",
        body: "Fixed-scope quotes and milestone-based payments in EUR or GBP, agreed in writing before work starts, with invoices that show exactly what each milestone delivered.",
      },
      {
        title: "Clear, written communication",
        body: "A short written update every working day, preview links for anything visual and a demo at each milestone — in Slack, Teams, email or your project tool.",
      },
      {
        title: "You own everything",
        body: "Code goes into your repository, hosting and third-party accounts are set up in your name, and documentation is written as we go. Nothing is held back at handover.",
      },
    ],
    compliance: {
      eyebrow: "Built for the European market",
      title: "GDPR-aware,\naccessible and multilingual.",
      italic: "accessible and multilingual.",
      lede: "European regulations shape how a site collects data, who can use it and where it is hosted. We plan for them from the first sprint.",
      items: [
        {
          title: "GDPR by design",
          body: "Data minimisation, lawful consent, clear retention, export and deletion of personal data, and a data processing agreement on request. Forms collect only what you need.",
        },
        {
          title: "Data kept in EU regions",
          body: "Databases, storage and servers deployed in EU or UK regions on Supabase, Vercel, Cloudflare or AWS, so personal data does not leave Europe without a reason.",
        },
        {
          title: "Cookie consent that works",
          body: "Analytics and marketing scripts load only after consent, with a consent banner that meets ePrivacy and UK PECR expectations rather than nudging people into accepting.",
        },
        {
          title: "Accessibility and languages",
          body: "Built to WCAG 2.2 AA with the European Accessibility Act in mind, plus multilingual sites with proper language routing, hreflang and translated metadata when you sell in more than one country.",
        },
      ],
    },
    services: ["website-development", "web-application-development", "saas-development", "ai-agent-development", "custom-software-development", "seo"],
    regionProjects: ["murali-somasundaram"],
    moreProjects: ["orelp", "matthew-freeman-music"],
    faqs: [
      {
        q: "How much of our working day overlaps with yours?",
        a: "Around five to six hours every weekday: roughly 9:00 a.m. to 2:30 p.m. in the UK and 9:00 a.m. to 3:30 p.m. in Central Europe. Calls, reviews and quick questions happen in real time during your morning and early afternoon.",
      },
      {
        q: "Are your builds GDPR compliant?",
        a: "We build with GDPR in mind: collecting only the data you need, consent before analytics, EU or UK data hosting, and the ability to export or delete personal data. We can sign a data processing agreement. Compliance also depends on how your business uses the data, so we recommend your own legal review.",
      },
      {
        q: "Can you host our data in the EU or UK?",
        a: "Yes. Databases, file storage and servers can be deployed in EU or UK regions on Supabase, Vercel, Cloudflare or AWS, and we document where each type of data lives.",
      },
      {
        q: "How do contracts and payments work?",
        a: "Each project starts with a written scope, timeline and fixed price in euros or pounds, split into milestones. You pay per milestone as work is delivered and approved. Ongoing support can be billed monthly.",
      },
      {
        q: "Can you build multilingual websites?",
        a: "Yes. We build sites with proper language routing, translated metadata and hreflang tags so each language ranks in its own market, and set them up so your team can manage translations.",
      },
    ],
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
