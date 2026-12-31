import type { Project, ProjectFilter } from "./types";

/**
 * Every fact here comes from the founder's published portfolio
 * (manjudev.netlify.app). Do not add metrics or outcomes that are not verified.
 */
export const projects: Project[] = [
  {
    slug: "orelp",
    number: "01",
    name: "Orelp",
    tagline: "Real estate marketplace for India and the UAE on Next.js and Supabase",
    industry: "Real Estate",
    classification: "Client work",
    clientLocation: "India and the UAE",
    liveNote: "Live — used daily by buyers, agents, owners and admins",
    filters: ["web-apps", "business", "saas"],
    summary:
      "A full real estate marketplace for India and the UAE: public listings and search, four role-based dashboards, lead approval and a credit-based leads marketplace, CRM integrations and an admin panel — rebuilt on Next.js and Supabase from a legacy WordPress/WPL stack without losing a single listing, agent or login.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Python", "Razorpay", "Cloudflare R2", "Playwright", "PM2"],
    live: { href: "https://orelp.com/", label: "orelp.com" },
    images: [
      { src: "/projects/orelp-1.jpg", alt: "Orelp homepage with property search across cities", caption: "Homepage — property search across cities" },
      { src: "/projects/orelp-2.jpg", alt: "Orelp service sections for search, consultation and assistance", caption: "Service sections — search, consultation and end-to-end assistance" },
      { src: "/projects/orelp-3.jpg", alt: "Orelp property listings page", caption: "Listings rendered from Supabase, ~350k rows behind them" },
    ],
    highlights: [
      "Moved a ~350,000-row WordPress/WPL database into Supabase through a full Python migration pipeline, lifting WordPress users into Supabase Auth.",
      "Four role-based dashboards (admin, agent, owner, user) with listing moderation, lead approval and reassignment, media uploads to Cloudflare R2 and real-time notifications.",
      "A credit-based Leads Marketplace paid through Razorpay, with invoices, dynamic pricing by property category and CRM delivery to Zoho, Salesforce, LeadSquared, Sell.Do, TeleCRM and LeadRat.",
    ],
    caseStudy: {
      challenge:
        "Orelp ran on WordPress. Years of listings, agents and users lived in a WPL schema that was never designed to be read by anything else — a single property was spread across several meta tables. The rebuild only mattered if every row arrived, and if existing agents could keep their listings and their login.",
      solution:
        "We mapped the legacy schema first, working out what a property actually was across WPL's meta tables. A batched, re-runnable Python pipeline then extracted and transformed the data, so a failure halfway through was never a restart from zero. The destination was a typed Supabase Postgres schema designed for the product being written, not the one being replaced — and WordPress users were lifted into Supabase Auth so accounts carried across intact.",
      design:
        "The public site leads with a hero search — suggestions, voice search, trending locations and new launches — followed by listings with buy/rent, category, type and BHK filters, and a detail page with gallery, floor plans, similar properties and an enquiry form. Visitors can save, compare and revisit properties and run an EMI calculator. Agents and owners get a guided, step-by-step Add Property form; admins get a dedicated panel for moderation, leads, events and insights.",
      architecture: [
        { label: "Legacy source", detail: "WordPress + WPL tables, listings spread across meta rows" },
        { label: "Python pipeline", detail: "Batched extraction, re-runnable transformation" },
        { label: "Supabase Postgres", detail: "Typed tables, relations, row-level security, Auth" },
        { label: "Next.js application", detail: "Public portal, four dashboards, admin panel, PWA" },
        { label: "Integrations", detail: "Razorpay, Cloudflare R2, six CRMs, reCAPTCHA, analytics" },
      ],
      features: [
        "Property search, listings and detail pages",
        "Four role-based dashboards",
        "Lead approval and Leads Marketplace",
        "CRM integrations",
        "Admin panel",
        "Installable PWA",
      ],
      featureGroups: [
        {
          title: "Public website",
          items: [
            "Home page with hero search, suggestions and voice search, new launches, recently added listings, trending locations, builders, categories, testimonials, FAQ, ROI section and lead capture form",
            "Premium Showcase banner for company projects and sponsored listings",
            "Listings with buy/rent, category (residential, commercial, industrial, land), property type and BHK filters, sorting and pagination; unsorted results reshuffle daily",
            "Property detail page with image gallery, floor plan carousel, tabbed details, similar properties, share buttons and enquiry form",
            "Visitor tools: saved properties, compare tray, recently viewed and an EMI calculator",
            "Curated NRI and Upcoming Projects pages driven by flags set on each property",
            "UAE market page, a locations index and a page per city with property counts",
            "Events list and detail pages with RSVP and sharing",
            "Blog, About, Services, Contact, Privacy Policy and Terms pages",
            "Chatbot widget, floating action buttons, newsletter signup and Google Analytics",
          ],
        },
        {
          title: "Accounts and dashboards",
          items: [
            "Sign-in with email and password, email one-time codes or Google, plus password reset",
            "Four roles — admin, agent, owner and user — each with its own dashboard; a database rule prevents self-promotion",
            "Agent and owner dashboards with My Listings, My Leads, a step-by-step Add Property form and a profile page",
            "Image, video and PDF uploads to Cloudflare R2",
            "Real-time notification bell and notifications page with per-user settings and email alerts",
            "CRM delivery of leads to Zoho, Salesforce, LeadSquared, Sell.Do, TeleCRM or LeadRat via a background worker, with per-lead sync status",
          ],
        },
        {
          title: "Admin panel and Leads Marketplace",
          items: [
            "Admin sections for Leads, Properties, Premium Showcase, Events, Marketplace Leads, Enquiries, Users, Activity log and Insights",
            "Listing moderation: pending → approved or disapproved; only approved listings are public",
            "Lead approval with reassignment and multi-agent assignment; Excel import of leads",
            "Leads Marketplace: agents buy leads with Razorpay-paid credits (₹100 per credit), with printable invoices; pricing by category and value — residential 2–25 credits, commercial or industrial 3–30; admins can reprice or remove leads",
            "Data export, separate admin login, site enquiry management and contact details settings",
          ],
        },
        {
          title: "Platform",
          items: [
            "Installable progressive web app with offline page and install button",
            "Row-level security, reCAPTCHA on public forms, input sanitising and safe error messages",
            "Playwright end-to-end tests for the property form and media uploads",
            "Zero-downtime deployment with PM2 on a Hostinger server",
          ],
        },
      ],
      outcomes: [
        "Live at orelp.com and in daily use by buyers, agents, owners and admins.",
        "Approximately 350,000 database rows migrated from WordPress/WPL into Supabase.",
        "Existing WordPress users moved into Supabase Auth, keeping their listings and their login.",
        "Every item in the client's admin requirements — events, lead approval with reassignment, the NRI and Upcoming flags and their pages — shipped.",
      ],
    },
    services: ["web-application-development", "custom-software-development", "website-development"],
  },
  {
    slug: "sanjay-kohlu-wale",
    number: "02",
    name: "Sanjay Kohlu Wale",
    tagline: "E-commerce platform, admin and mobile app for a cold-pressed oils brand",
    industry: "E-commerce",
    classification: "Client work",
    clientLocation: "Delhi, India",
    liveNote: "Live — taking orders from customers across Delhi NCR",
    filters: ["websites", "web-apps", "business"],
    summary:
      "A complete e-commerce platform for Sanjay Kohlu Wale India Private Limited, a Delhi producer of kachi ghani oils and desi ghee: a Next.js storefront with Razorpay and cash-on-delivery checkout, promotions, guest order tracking and pincode delivery checks; an admin dashboard for orders, stock and packing slips; Sanity CMS; transactional email; and a React Native mobile app.",
    stack: ["Next.js 16", "React Native (Expo)", "Sanity CMS", "Supabase", "PostgreSQL", "Razorpay", "Resend", "Sentry"],
    live: { href: "https://www.sanjaykohluwale.com/", label: "sanjaykohluwale.com" },
    images: [
      { src: "/projects/sanjaykohluwale-1.jpg", alt: "Sanjay Kohlu Wale homepage with rotating featured oil hero", caption: "Homepage — featured product hero with category navigation" },
      { src: "/projects/sanjaykohluwale-2.jpg", alt: "Sanjay Kohlu Wale product collection grid", caption: "Product collection — categories, sizes and prices" },
      { src: "/projects/sanjaykohluwale-3.jpg", alt: "Sanjay Kohlu Wale three ways to shop and store locator", caption: "Three ways to shop and the seven-store locator" },
    ],
    highlights: [
      "Storefront with collections, product variants and bundles, live sold-out detection, pincode delivery zones, Razorpay or cash-on-delivery checkout, coupons and guest order tracking.",
      "Admin dashboard for orders (delivery dates, delays, staff notes, COD cancellation, bulk packing slips), stock with a change log, promotions, users, review moderation and activity logs with CSV export.",
      "Sanity Studio CMS with a publish webhook, Resend order emails, a React Native (Expo) mobile app on a dedicated API, and rate limits, webhook signature checks and Sentry monitoring throughout.",
    ],
    caseStudy: {
      challenge:
        "A family business pressing oil in Delhi since 1970 sold almost entirely in person across seven shops. The brand needed a real online business — not a brochure — that could carry a large, growing catalogue, take payments and cash on delivery, run promotions, keep stock honest, let staff pack and ship orders, and reach customers on their phones, while still feeling like the traditional kohlu it is built on.",
      solution:
        "We built it as one platform: a Next.js 16 storefront on Supabase/Postgres with Sanity as the CMS; an admin dashboard where staff manage orders, stock, promotions, users and reviews; Resend emails for every order stage; and a React Native (Expo) app that shares the same accounts, catalogue and orders through a dedicated mobile API. Razorpay handles online payment with signature-checked webhooks, cash on delivery is a first-class option with its own limits, and guests can track orders from any device until they sign in and claim them.",
      design:
        "An editorial, warm palette with serif headings and product photography gives the brand its heritage feel. The homepage opens on a rotating hero of signature oils, moves into the collection and category grids, explains the kachi ghani process, and closes on three ways to shop — online, WhatsApp or in store — with the nearest outlets.",
      architecture: [
        { label: "Next.js 16 storefront", detail: "Shop, checkout, tracking, account and content pages" },
        { label: "Supabase / Postgres", detail: "Orders, carts, stock, promotions, users; 14 migrations" },
        { label: "Sanity CMS", detail: "Products, collections, pages, FAQs, locations, reviews, delivery zones" },
        { label: "Razorpay + Resend", detail: "Payments with webhook checks; transactional emails" },
        { label: "Expo mobile app", detail: "iOS/Android app on a dedicated mobile API" },
      ],
      features: [
        "Storefront with variants, bundles and live stock",
        "Razorpay or cash-on-delivery checkout",
        "Promotions and coupons (four types)",
        "Admin dashboard for orders, stock and users",
        "Sanity CMS with publish webhook",
        "React Native mobile app",
      ],
      featureGroups: [
        {
          title: "Storefront",
          items: [
            "Home page with featured content and FAQs; collections (all products and per-collection pages)",
            "Product pages with variants (sizes/packs), bundles, compliance information and SEO fields",
            "Cart: add, change quantity, remove, clear — synced between guest and signed-in carts",
            "Live sold-out detection per SKU from current stock",
            "Pincode delivery check with Delhi NCR delivery zones, a remembered pincode and shipping quotes",
            "Checkout with Razorpay online payment or cash on delivery, checkout limits and required consent; order confirmation page",
            "Guest order tracking from any device; guest orders link to the account on sign-in",
            "Blog, Our Story, Contact enquiry form, FAQs, Store Locations, Policies and Delete Account pages",
            "WhatsApp ordering as an alternative to checkout",
          ],
        },
        {
          title: "Customer accounts and promotions",
          items: [
            "Register, log in, reset password and resend confirmation email; Google Sign-In (Firebase token → Supabase)",
            "Account page with order history",
            "Four promotion types: percentage off, fixed amount off, free shipping and buy X get Y",
            "Promotions scoped to specific products or variants, with statuses (active, paused and more) and coupon abuse protection",
          ],
        },
        {
          title: "Admin dashboard",
          items: [
            "Orders: list, detail and status changes; expected delivery dates; mark delayed or clear the delay; staff notes; cancel COD orders",
            "Packing slips printed singly or in bulk, and marked as printed",
            "Stock: set levels or stop tracking, with a stock change log",
            "Promotions: create, edit, duplicate and change status",
            "Users list and detail pages; review moderation (approve or resolve)",
            "Activity logs with CSV export",
          ],
        },
        {
          title: "Notifications and CMS",
          items: [
            "Resend emails to customers: Order confirmed, Out for delivery, Delivery update and Delivered",
            "Admin alert for every new order with total and COD flag; a log of every email sent",
            "Sanity Studio at /studio with Products, Collections, Blog posts, Pages, FAQs, Store locations, Reviews, Delivery zones, Delivery settings and Site settings",
            "Webhook refreshes the site whenever content is published",
          ],
        },
        {
          title: "Mobile app (React Native / Expo)",
          items: [
            "Home, Shop, Cart and Account tabs; product pages, search, wishlist and product reviews",
            "Checkout through the website's mobile payment page; orders list and order detail",
            "Saved addresses, profile, settings and notifications",
            "Login, register, forgot/reset password and OAuth sign-in",
            "Blog, content pages, policies, help and contact; a dedicated mobile API",
          ],
        },
        {
          title: "Security, reliability and tooling",
          items: [
            "Rate limits on sign-in, checkout, coupons and order lookup; Razorpay webhook signature checks",
            "Consent required on every form; public database API access revoked",
            "Sentry error monitoring with third-party script noise filtered out; health check endpoint",
            "Catalogue import from Excel/Google Sheets and Shopify collections with a preview before applying",
            "Seed scripts, 14 database migrations, and test suites for cart, auth, orders, promotions, shipping, emails, security and the catalogue",
          ],
        },
      ],
      outcomes: [
        "Live at sanjaykohluwale.com, selling the full range online with free home delivery across Delhi NCR.",
        "One platform serving the website, the admin team and the mobile app from shared accounts, catalogue and orders.",
      ],
    },
    services: ["web-application-development", "website-development", "custom-software-development", "seo"],
  },
  {
    slug: "murali-somasundaram",
    number: "03",
    name: "Mr Murali Somasundaram",
    tagline: "Private practice website for a London consultant surgeon",
    industry: "Healthcare",
    classification: "Client work",
    clientLocation: "London, UK",
    liveNote: "Live — taking private appointment enquiries",
    filters: ["websites"],
    summary:
      "Practice website for Mr Murali Somasundaram, a consultant general and HPB surgeon in London: expertise pages for general, HPB and emergency surgery, insurer and self-pay information, patient stories, FAQs, a blog and a prominent book-an-appointment flow — built on WordPress so the practice can update it themselves.",
    stack: ["WordPress", "PHP", "Custom theme"],
    live: { href: "https://muralisurgeon.co.uk/", label: "muralisurgeon.co.uk" },
    images: [
      { src: "/projects/muralisurgeon-1.jpg", alt: "Mr Murali Somasundaram website homepage hero", caption: "Homepage — patient-first positioning with direct booking" },
      { src: "/projects/muralisurgeon-2.jpg", alt: "About section and expertise cards on the surgeon's website", caption: "About and expertise — general, HPB and emergency surgery" },
      { src: "/projects/muralisurgeon-3.jpg", alt: "FAQ accordion and book-an-appointment banner", caption: "FAQ and the book-an-appointment call to action" },
    ],
    highlights: [
      "Clear structure for patients: About, Expertise (General, HPB and Emergency Surgery), Resources (Blog, FAQ) and Contact, with phone, PA email and Book an Appointment in the header.",
      "Insurer logos (Aviva, AXA, Allianz, Healix, Vitality, WPA, Bupa) and self-pay package information so patients can check cover before they call.",
      "Patient stories, FAQ accordion and a blog, all editable by the practice in WordPress.",
    ],
    caseStudy: {
      challenge:
        "A consultant surgeon with a complex specialism needed a site that explains what he treats in plain language, reassures patients about insurance and self-pay options, and turns a visit into a booked consultation — without a developer being needed for every content change.",
      solution:
        "We built a custom WordPress site with a calm clinical visual language: a patient-first hero, an About section covering training and specialisms, three expertise pages (general, HPB and emergency surgery), an insurers and self-pay section, patient stories, FAQs and a blog. Booking and contact details sit in the header on every page.",
      design:
        "Soft blue palette, large readable type and operating-theatre photography kept subtle behind the content. Service cards use full-bleed imagery with the procedures listed up front — hernia repair, gallbladder surgery, lump removal — so patients find themselves quickly.",
      architecture: [
        { label: "WordPress", detail: "Custom theme, editable pages and posts" },
        { label: "Expertise pages", detail: "General, HPB and emergency surgery" },
        { label: "Resources", detail: "Blog, FAQ accordion, patient stories" },
        { label: "Conversion", detail: "Book an Appointment and contact on every page" },
      ],
      features: [
        "Patient-first homepage and About",
        "Three expertise pages",
        "Insurers and self-pay section",
        "Patient stories",
        "FAQ accordion and blog",
        "Book-an-appointment flow",
      ],
      outcomes: ["Live at muralisurgeon.co.uk and receiving private appointment enquiries."],
    },
    services: ["website-development", "seo"],
  },
  {
    slug: "b2i-club",
    number: "04",
    name: "B2I Club",
    tagline: "Community website for NRIs returning to India",
    industry: "Community & Membership",
    classification: "Client work",
    clientLocation: "India",
    liveNote: "Live — accepting membership applications",
    filters: ["websites"],
    summary:
      "Website for B2I (Back 2 India) Club, a membership community for NRIs moving back to India: what the club is, why to join, featured members and member stories, an event photo gallery, a blog of guides and meetup write-ups, FAQs and a membership application flow — on WordPress.",
    stack: ["WordPress", "PHP", "Custom theme"],
    live: { href: "https://b2i.club/", label: "b2i.club" },
    images: [
      { src: "/projects/b2i-1.jpg", alt: "B2I Club homepage hero: a community for NRIs returning to India", caption: "Homepage — join the community" },
      { src: "/projects/b2i-2.jpg", alt: "B2I Club meetup photo gallery and Why Join section", caption: "Meetup gallery and why join" },
      { src: "/projects/b2i-3.jpg", alt: "B2I Club blog cards and FAQ accordion", caption: "Blog and membership FAQs" },
    ],
    highlights: [
      "Home, About, Blog, FAQ and Contact with a Join the Community call to action throughout.",
      "Why Join (ask real questions, connect locally, learn from experience), featured members, member stories and a scrolling gallery of meetup photos.",
      "Blog for guides and event write-ups, FAQ accordion covering applications, fees, eligibility and the Elite Club, and a membership application form reviewed by the team.",
    ],
    caseStudy: {
      challenge:
        "A new community for returning NRIs needed a home on the web that explains the idea quickly, shows that real people and real meetups are behind it, and makes applying for membership simple — with content the organisers can keep adding to as the club grows.",
      solution:
        "We built a WordPress site with a bold, tricolour-accented identity: a direct hero and Join call to action, What is B2I and Why Join sections, a featured members grid and member stories, a meetup photo carousel, a blog for guides and event recaps, a membership FAQ and an application form that routes to the team for review.",
      design:
        "A strong blue field with white type and the India tricolour picked out in the wordmark and headline. Content blocks alternate between full-width colour and white cards so long pages stay easy to scan; the Join button repeats at every natural pause.",
      architecture: [
        { label: "WordPress", detail: "Custom theme, editable sections, posts and FAQs" },
        { label: "Community content", detail: "Members, stories and meetup gallery" },
        { label: "Blog", detail: "Guides, launch and meetup write-ups" },
        { label: "Membership", detail: "Application form reviewed by the team" },
      ],
      features: [
        "What is B2I and Why Join sections",
        "Featured members and member stories",
        "Meetup photo gallery",
        "Blog of guides and event recaps",
        "Membership FAQ accordion",
        "Membership application form",
      ],
      outcomes: ["Live at b2i.club and accepting membership applications."],
    },
    services: ["website-development", "social-media-marketing", "seo"],
  },
  {
    slug: "matthew-freeman-music",
    number: "05",
    name: "Matthew Freeman Music",
    tagline: "Booking website for a South Alabama acoustic musician",
    industry: "Music & Entertainment",
    classification: "Client work",
    clientLocation: "Alabama, USA",
    liveNote: "Live — taking venue and private event bookings",
    filters: ["websites"],
    summary:
      "Website for Matthew Freeman, a solo acoustic country, bluegrass and Southern rock artist in South Alabama: a full-screen live hero, a filterable library of live performance videos with a page for each song, booking packages with prices, a detailed enquiry form, tour dates, a printable electronic press kit and WhatsApp contact — built with Next.js.",
    stack: ["Next.js", "React", "TypeScript", "Netlify"],
    live: { href: "https://matthewfreemanmusic.netlify.app/", label: "matthewfreemanmusic.netlify.app" },
    images: [
      { src: "/projects/matthewfreeman-1.jpg", alt: "Matthew Freeman Music homepage with a full-screen live performance hero", caption: "Homepage — live performance hero with Watch Live and Book Matthew" },
      { src: "/projects/matthewfreeman-2.jpg", alt: "Live performance video library filtered by genre", caption: "Video library — live sessions filterable by genre" },
      { src: "/projects/matthewfreeman-3.jpg", alt: "Booking packages with prices beside the event enquiry form", caption: "Booking — four priced packages and the event enquiry form" },
    ],
    highlights: [
      "Full-screen live hero, a 'now showing' performance ticker and clear Watch Live and Book Matthew calls to action on every page.",
      "Live performance video library filterable by genre (country, Southern rock, '90s alternative, Americana, blues rock), with a dedicated page for each song.",
      "Booking page with four priced packages, travel and production details, an event enquiry form, FAQs, a printable press kit and WhatsApp contact.",
    ],
    caseStudy: {
      challenge:
        "A working acoustic musician needed one place to send venues, bars and people planning private events: somewhere that shows what a live set actually sounds like, answers the practical questions (price, length, travel, sound system) and turns interest into a booking enquiry with every detail needed to quote.",
      solution:
        "We built a Next.js site around live video and booking. The homepage opens on a full-screen performance and a selection of live sessions; a video library groups every performance by genre with its own page; the booking page sets out four packages with price ranges next to a structured enquiry form; and a print-ready electronic press kit gives promoters the bio, genres, travel radius and press photos in one place.",
      design:
        "Black-and-white live photography, oversized wide display type and a restrained warm accent keep the focus on the performances. A light/dark toggle, a floating WhatsApp button and a sticky Book Matthew button make getting in touch easy from anywhere on the site.",
      architecture: [
        { label: "Next.js site", detail: "Home, Music, Videos, Tour, About, Merch, Booking, Contact" },
        { label: "Video library", detail: "Genre filters and a page per performance" },
        { label: "Booking", detail: "Priced packages, enquiry form and FAQs" },
        { label: "Press kit", detail: "Bio, genres, travel radius, press photos; print or save as PDF" },
      ],
      features: [
        "Full-screen live performance hero",
        "Genre-filtered video library with song pages",
        "Four priced booking packages",
        "Event enquiry form with package preselect",
        "Printable electronic press kit",
        "Tour dates, merch, WhatsApp and socials",
      ],
      featureGroups: [
        {
          title: "Music and video",
          items: [
            "Full-screen live performance hero with a 'now showing' ticker for the featured session",
            "Selected live sessions on the homepage with song, original artist, genre and duration",
            "Video library filterable by country, Southern rock, '90s alternative, Americana and blues rock",
            "A dedicated page for each performance with performer, style, a Book Matthew button, sharing and related videos",
          ],
        },
        {
          title: "Booking and enquiries",
          items: [
            "Four packages with price ranges: Acoustic Feature, Standard Venue Show, Extended Venue Show and Private Event",
            "Package links that open the enquiry form with that package already selected",
            "Enquiry form covering event type, date, venue, city, audience size, set length, package, budget and requirements, with spam protection",
            "Travel and production details (own PA, opening sets, 150-mile radius, selected dates up to 250 miles) and a booking FAQ",
            "Direct email, phone and a floating WhatsApp button with a prefilled message",
          ],
        },
        {
          title: "Press, tour and site",
          items: [
            "Electronic press kit with short and extended bio, genres, format, travel radius, press photos and videos — print or save as PDF",
            "Tour page for public dates, with a request-a-performance fallback when no dates are listed",
            "Merch page ready for launch, About and Contact pages, Instagram and TikTok links",
            "Light/dark theme toggle, privacy policy and terms",
          ],
        },
      ],
      outcomes: ["Live and used to take booking enquiries from venues and private events across South Alabama."],
    },
    services: ["website-development", "seo"],
  },
  {
    slug: "makemeprepare",
    number: "06",
    name: "MakeMePrepare",
    tagline: "Mock test platform for UPSC, SSC, Banking and Railways exams",
    industry: "Education & EdTech",
    classification: "Client work",
    clientLocation: "India",
    liveNote: "Live on the web — mobile app and examiner portal coming next",
    filters: ["web-apps", "saas"],
    summary:
      "A mock test platform for Indian government exam aspirants: timed tests on the official exam patterns for UPSC Civil Services, SSC CGL, IBPS PO and RRB NTPC, an exam-style test interface with section timers and a five-state question palette, scores, ranks and percentiles, a mistake notebook, free and paid tests from multiple examiners, and one account across web and mobile — built with Next.js.",
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    live: { href: "https://makemeprepare-l.vercel.app/", label: "makemeprepare-l.vercel.app" },
    images: [
      { src: "/projects/makemeprepare-1.jpg", alt: "MakeMePrepare homepage: practise like it's exam day", caption: "Homepage — reviewed mock tests with a free first test" },
      { src: "/projects/makemeprepare-2.jpg", alt: "SSC CGL exam page listing free and paid mock tests", caption: "Exam page — tests by type, price, language and examiner" },
      { src: "/projects/makemeprepare-3.jpg", alt: "Exam interface, rankings, mistake notebook and score trend features", caption: "Exam-style interface, rankings, mistake notebook and score trend" },
    ],
    highlights: [
      "Mock tests on the official patterns for UPSC Civil Services Prelims, SSC CGL Tier 1, IBPS PO Prelims and RRB NTPC CBT 1, with real marking schemes, negative marking and English/Hindi versions.",
      "An exam-day interface: section timers, a five-state question palette, mark for review, zoom and a language toggle, with answers saved on the device first so a dropped connection loses nothing.",
      "Score, rank and percentile after every test, comparison with the topper, worked solutions, a mistake notebook and a score trend against last year's cutoff — on one account across web and mobile.",
    ],
    caseStudy: {
      challenge:
        "Aspirants for UPSC, SSC, Banking and Railways exams practise on mock tests that often recycle questions and ship with wrong answer keys. The client wanted a platform that sources original tests from many examiners, has every test reviewed before it goes live, and gives students a practice experience close enough to the real computer-based test that exam day feels familiar.",
      solution:
        "We built a Next.js platform around three groups of users. Students pick their target exams, take free or paid timed mocks on the official pattern, and get scores, percentiles and a mistake notebook that follow them across web and mobile. Examiners publish tests that a subject reviewer approves before release. Each exam has its own page with its pattern, syllabus, key dates, last cutoff and test catalogue filtered by full mocks, sectionals and previous-year papers.",
      design:
        "A calm blue palette, rounded cards and clear numbers keep the focus on practice and progress. Marketing pages explain the product with real interface previews — the dashboard, the question palette, the score trend — so students see exactly what they are signing up for.",
      architecture: [
        { label: "Next.js platform", detail: "Marketing site, exam pages, student dashboard, sign-in" },
        { label: "Test engine", detail: "Timed sections, question palette, offline-first answer saving" },
        { label: "Results", detail: "Score, rank, percentile, solutions, mistake notebook, cutoff trend" },
        { label: "Marketplace", detail: "Free and paid tests from multiple examiners, reviewed before release" },
      ],
      features: [
        "Mocks on official exam patterns",
        "Exam-style test interface",
        "Score, rank and percentile",
        "Mistake notebook and score trend",
        "Exam pages with pattern and cutoffs",
        "Google and email sign-in",
      ],
      featureGroups: [
        {
          title: "Students",
          items: [
            "Choose target exams, language and preparation stage, with a free first test ready straight away",
            "Timed mocks with section timers, a five-state question palette (answered, not answered, marked for review, not visited), zoom and an English/Hindi toggle",
            "Answers saved on the device first and synced when the connection returns, so an attempt can resume exactly where it stopped",
            "Results with score, rank, percentile, a section-wise breakdown, comparison with the topper and worked solutions",
            "Dashboard with tests taken, average score, best percentile, questions practised, section accuracy and a score trend against last year's cutoff",
            "Mistake notebook, bookmarks and purchases, synced across web and mobile on up to two devices per account",
          ],
        },
        {
          title: "Exams and tests",
          items: [
            "Exam pages for UPSC Civil Services, SSC CGL, IBPS PO and RRB NTPC with the official pattern, marking scheme, syllabus, key dates and last cutoff",
            "Test catalogue filtered by free tests, full mocks, sectionals and previous-year papers, with price, length, language and examiner",
            "Negative marking applied the way each real paper does",
          ],
        },
        {
          title: "Examiners and platform",
          items: [
            "Examiner programme: publish mock tests, with review, delivery, payments and payouts handled by the platform (portal launching next)",
            "Every test approved by a subject reviewer before it goes live",
            "Google and email sign-in, privacy, terms and refund policies",
            "Android and iPhone apps with the same tests and results as the web (coming soon)",
          ],
        },
      ],
      outcomes: ["Live on the web with reviewed mock tests for SSC, Banking and Railways exams, and UPSC as the main focus."],
    },
    services: ["web-application-development", "saas-development", "website-development"],
  },
  {
    slug: "tripnexus",
    number: "07",
    name: "TripNexus",
    tagline: "B2B travel and multi-vendor discovery platform",
    industry: "Travel & Hospitality",
    classification: "Personal product",
    filters: ["web-apps", "saas"],
    summary:
      "A B2B travel and vendor discovery platform — restaurants, transport, stays and local businesses under one traveller-facing surface.",
    stack: ["Next.js", "Supabase", "Razorpay", "REST APIs"],
    live: { href: "https://tripnexus.netlify.app", label: "tripnexus.netlify.app" },
    images: [
      { src: "/projects/tripnexus-1.jpg", alt: "TripNexus homepage for travel discovery", caption: "Traveller-facing discovery homepage" },
      { src: "/projects/tripnexus-2.jpg", alt: "TripNexus category hub for places, transport, food and stays", caption: "Category hub across places, transport, food and stays" },
      { src: "/projects/tripnexus-3.jpg", alt: "TripNexus featured places and vendor entry points", caption: "Featured places and vendor entry points" },
    ],
    highlights: [
      "Built the full stack: vendors register, list services and take orders end to end — cart, checkout and payment.",
      "Designed a multi-vendor architecture where distinct business types share one discovery experience without forking the data model.",
      "Deployed to production and running against real vendor and user workflows.",
    ],
    caseStudy: {
      challenge:
        "Travellers look for restaurants, transport, stays and local businesses in different places, and small vendors rarely have a way to reach them directly. A single platform had to serve very different business types without turning into four separate products stitched together.",
      solution:
        "TripNexus gives every vendor type the same core journey — register, list services, take orders — on top of one shared data model. Travellers browse a single category hub, add services to a cart and pay through Razorpay at checkout.",
      design:
        "The interface is organised around a category hub across places, transport, food and stays, with featured places and clear vendor entry points so both sides of the marketplace find their way in quickly.",
      architecture: [
        { label: "Next.js front end", detail: "Traveller discovery and vendor flows" },
        { label: "REST APIs", detail: "Listings, carts and orders" },
        { label: "Supabase", detail: "Shared multi-vendor data model and auth" },
        { label: "Razorpay", detail: "Checkout and payments" },
      ],
      features: [
        "Vendor registration and service listings",
        "Category hub across places, transport, food and stays",
        "Cart, checkout and payment",
        "Order handling for vendors",
        "Multi-vendor architecture on a single data model",
      ],
      outcomes: ["Deployed to production and running against real vendor and user workflows."],
    },
    services: ["saas-development", "web-application-development"],
  },
  {
    slug: "attendance-management-system",
    number: "08",
    name: "Attendance Management System",
    tagline: "Cloud attendance tracking for a college",
    industry: "Education",
    classification: "Academic project",
    filters: ["business"],
    summary:
      "An app-based attendance tracker for a college, built on Firebase as a real-time database to automate recording and reporting.",
    stack: ["Python", "Firebase"],
    images: [],
    highlights: [
      "Automated attendance recording and reporting, cutting the manual load on teachers substantially.",
      "First real exposure to cloud databases, async data sync and workflows with actual users on the other end.",
    ],
    services: ["custom-software-development"],
  },
  {
    slug: "syniaa",
    number: "09",
    name: "Syniaa",
    tagline: "Marketing website for a B2B data platform",
    industry: "B2B Data",
    classification: "Website build",
    filters: ["websites"],
    summary:
      "Marketing site for a B2B data platform selling verified, real-time US business leads — a long-scroll landing page with feature, blog and support sections.",
    stack: [],
    live: { href: "https://syniaa.netlify.app/", label: "syniaa.netlify.app" },
    images: [{ src: "/projects/syniaa.jpg", alt: "Syniaa landing page", caption: "Long-scroll landing page" }],
    highlights: ["Long-scroll landing page with feature, blog and support sections."],
    services: ["landing-page-development", "website-development"],
  },
  {
    slug: "nxdigi",
    number: "10",
    name: "NXDigi",
    tagline: "Digital agency website with enquiry flow",
    industry: "Professional Services",
    classification: "Website build",
    filters: ["websites"],
    summary:
      "Agency site for Nexus Digital covering services, portfolio and testimonials, with animated stats and a quote-request flow.",
    stack: [],
    live: { href: "https://nxdigi.netlify.app/", label: "nxdigi.netlify.app" },
    images: [{ src: "/projects/nxdigi.jpg", alt: "NXDigi agency website homepage", caption: "Services, portfolio and quote request" }],
    highlights: ["Services, portfolio and testimonials sections.", "Quote-request enquiry flow."],
    services: ["website-development"],
  },
  {
    slug: "dps-floral-flowers",
    number: "11",
    name: "DPS Floral Flowers",
    tagline: "Florist portfolio with a filterable gallery",
    industry: "Retail",
    classification: "Website build",
    filters: ["websites"],
    summary:
      "Portfolio site for a florist — a filterable bouquet gallery with featured arrangements, services and testimonials.",
    stack: [],
    live: { href: "https://dpsfloralflowers.netlify.app/", label: "dpsfloralflowers.netlify.app" },
    images: [{ src: "/projects/dpsfloral.jpg", alt: "DPS Floral Flowers website with bouquet gallery", caption: "Filterable bouquet gallery" }],
    highlights: ["Filterable bouquet gallery.", "Featured arrangements and services sections."],
    services: ["website-development"],
  },
  {
    slug: "custom-json-builder",
    number: "12",
    name: "Custom JSON Builder",
    tagline: "Visual JSON schema builder",
    industry: "Developer Tools",
    classification: "Tool",
    filters: ["tools"],
    summary:
      "A visual JSON schema builder: compose nested fields on the left, watch the document build itself on the right, then copy or download it.",
    stack: [],
    live: { href: "https://custome-json-builder.netlify.app/", label: "custome-json-builder.netlify.app" },
    images: [{ src: "/projects/jsonbuilder.jpg", alt: "Custom JSON Builder editor with live preview", caption: "Nested field editor with live document preview" }],
    highlights: ["Compose nested fields visually.", "Live JSON preview with copy and download."],
    services: ["web-application-development"],
  },
  {
    slug: "gym-class-booking",
    number: "13",
    name: "Gym Class Booking",
    tagline: "Membership and class scheduling platform",
    industry: "Fitness & Wellness",
    classification: "Personal product",
    filters: ["web-apps"],
    summary:
      "BeastMode — a gym platform with member accounts, class scheduling and booking, trainer profiles, membership tiers and a free-trial signup.",
    stack: [],
    repo: { href: "https://github.com/ManjunathShendge/gym-class-booking", label: "Source on GitHub" },
    images: [],
    highlights: ["Member accounts and membership tiers.", "Class scheduling and booking.", "Trainer profiles and free-trial signup."],
    services: ["web-application-development"],
  },
  {
    slug: "task-manager",
    number: "14",
    name: "Task Manager",
    tagline: "Task tracker with sessions, priorities and search",
    industry: "Productivity",
    classification: "Tool",
    filters: ["tools", "web-apps"],
    summary:
      "Full CRUD task tracker with per-user sessions, priorities, due dates, tag filtering, search, sorting and completed/incomplete views — plus a dark mode toggle.",
    stack: [],
    repo: { href: "https://github.com/ManjunathShendge/TaskManager", label: "Source on GitHub" },
    images: [],
    highlights: ["Per-user sessions.", "Priorities, due dates and tags.", "Filtering, search and sorting."],
    services: ["web-application-development", "custom-software-development"],
  },
];

export const projectFilters: { id: ProjectFilter | "all"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "websites", label: "Websites" },
  { id: "web-apps", label: "Web Applications" },
  { id: "saas", label: "SaaS & Platforms" },
  { id: "business", label: "Business Software" },
  { id: "tools", label: "Tools & Utilities" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
