import type { Industry } from "./types";

export const industries: Industry[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    problems: [
      "Listings, enquiries and agent details scattered across a website plugin, spreadsheets and WhatsApp.",
      "Legacy portals that are slow to search and hard for agents to update themselves.",
    ],
    solutions: [
      "Property portals with fast search and filtering across cities, localities and price ranges.",
      "Role-based agent dashboards with guided listing forms and lead tracking.",
      "Safe migration of existing listings and user accounts off older CMS platforms.",
    ],
    services: ["web-application-development", "crm-development", "website-development", "seo"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    problems: [
      "Front-desk staff tied up with phone calls for bookings, reschedules and routine questions.",
      "Patient records, appointments and follow-ups managed in separate tools that do not talk to each other.",
    ],
    solutions: [
      "Online appointment booking with reminders and rescheduling.",
      "Clinic management software for patient records, schedules and follow-ups with role-based access.",
      "Chatbots that answer routine questions and hand over to staff for anything clinical.",
    ],
    services: ["custom-software-development", "web-application-development", "chatbot-development", "website-development"],
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    problems: [
      "Order, stock and customer data split between a storefront, marketplaces and manual spreadsheets.",
      "Support teams answering the same order-status and returns questions every day.",
    ],
    solutions: [
      "Custom storefronts with integrated checkout and payment gateways such as Razorpay.",
      "Inventory and order management dashboards that sync across sales channels.",
      "AI bots grounded in product and policy data to handle order and returns questions.",
    ],
    services: ["web-application-development", "erp-development", "ai-bot-development", "seo"],
  },
  {
    slug: "education",
    name: "Education",
    problems: [
      "Attendance, fees and student records handled on paper or in disconnected spreadsheets.",
      "Parents and students struggling to find timely information about classes, schedules and admissions.",
    ],
    solutions: [
      "Student and attendance management systems with automated reporting.",
      "Admissions and course websites with enquiry forms and clear programme information.",
      "Portals for students, parents and staff with role-based views.",
    ],
    services: ["custom-software-development", "web-application-development", "website-development", "chatbot-development"],
  },
  {
    slug: "travel-hospitality",
    name: "Travel & Hospitality",
    problems: [
      "Heavy reliance on third-party booking platforms and the commissions that come with them.",
      "Enquiries arriving across phone, email and WhatsApp with no single view of bookings.",
    ],
    solutions: [
      "Direct booking websites with availability, pricing and online payment.",
      "Multi-vendor discovery platforms for stays, transport, food and local experiences.",
      "WhatsApp and web chatbots for enquiries, booking confirmations and guest questions.",
    ],
    services: ["web-application-development", "saas-development", "chatbot-development", "website-development"],
  },
  {
    slug: "logistics-delivery",
    name: "Logistics & Delivery",
    problems: [
      "Dispatchers coordinating drivers and deliveries through calls and group chats.",
      "Customers chasing delivery status because tracking information is not shared with them.",
    ],
    solutions: [
      "Dispatch and delivery management dashboards with driver assignment and status updates.",
      "Customer-facing tracking pages and automated status notifications.",
      "AI agents that handle rescheduling requests and update bookings with staff approval.",
    ],
    services: ["custom-software-development", "erp-development", "ai-agent-development", "web-application-development"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    problems: [
      "Leads, proposals and client follow-ups tracked in inboxes and memory rather than a system.",
      "Websites that do not explain services clearly or turn visitors into enquiries.",
    ],
    solutions: [
      "Custom CRMs for leads, proposals, clients and follow-up reminders.",
      "Service websites with clear positioning and structured enquiry forms.",
      "Search and AI-assistant visibility through clear service content and consistent business details.",
    ],
    services: ["crm-development", "website-development", "seo", "geo"],
  },
  {
    slug: "fitness-wellness",
    name: "Fitness & Wellness",
    problems: [
      "Class bookings, memberships and payments managed manually at the front desk.",
      "Members dropping off because renewals and reminders are not followed up.",
    ],
    solutions: [
      "Member portals with class scheduling, booking and membership tiers.",
      "Online payments and renewal reminders for memberships and packages.",
      "WhatsApp chatbots for trial sign-ups, class questions and booking confirmations.",
    ],
    services: ["web-application-development", "chatbot-development", "website-development", "social-media-marketing"],
  },
  {
    slug: "retail",
    name: "Retail",
    problems: [
      "Local shops that are hard to find online and have no way to show their range.",
      "Stock, sales and supplier records kept in separate tools or on paper.",
    ],
    solutions: [
      "Catalogue and portfolio websites with filterable product galleries and enquiry options.",
      "Inventory, billing and supplier management software for single or multiple stores.",
      "Local search visibility and consistent business listings.",
    ],
    services: ["website-development", "erp-development", "seo", "social-media-marketing"],
  },
  {
    slug: "startups-saas",
    name: "Startups & SaaS",
    problems: [
      "Founders needing a working product in front of users before the runway runs short.",
      "Early prototypes that cannot handle multiple customers, billing or proper access control.",
    ],
    solutions: [
      "MVP and SaaS builds with multi-tenant data, authentication and subscription billing.",
      "Landing pages that explain the product clearly and capture sign-ups.",
      "AI features such as assistants and automated workflows built into the product.",
    ],
    services: ["saas-development", "landing-page-development", "agentic-platform-development", "web-application-development"],
  },
];
