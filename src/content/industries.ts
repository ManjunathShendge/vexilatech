import type { Industry } from "./types";

/**
 * Industries we build for. Each entry drives the homepage explorer, /industries and /industries/[slug].
 * Workflows, first projects and measures are editorial suggestions for discovery, not client results.
 * Only list portfolio slugs in `projects` when the work genuinely relates to the industry.
 */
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
    seo: {
      title: "Real Estate Website, Portal and CRM Development",
      description:
        "Property portals, agent dashboards, lead routing and CRM connections for real estate businesses, with a documented WordPress-to-Supabase marketplace migration.",
    },
    intro:
      "A property enquiry is only worth something if the right agent sees it quickly and follows it up. Most real estate software problems are about that handover: listings in one place, enquiries in another and follow-ups in someone's phone. We build portals, agent tools and the connections between them.",
    firstProject: {
      project: "Connect property enquiries to agent assignments and follow-up reminders.",
      question: "How do you currently find leads that nobody has contacted?",
    },
    workflow: {
      title: "From listing enquiry to assigned agent",
      steps: [
        "A buyer enquires on a listing from the website or a WhatsApp link.",
        "The enquiry is stored against the listing and matched to an existing contact if there is one.",
        "It is assigned to the listing's agent, or to a queue by locality if no agent is set.",
        "The agent gets a notification and a reminder if the lead is untouched after an agreed time.",
        "Managers see which enquiries have no owner and which follow-ups are overdue.",
      ],
    },
    discovery: [
      "Where do enquiries arrive today, and who sees them first?",
      "Do agents list their own properties, or does an admin team do it?",
      "Which records must survive a migration intact: listings, accounts, images, enquiry history?",
      "Do you already use a CRM that the portal should send leads to?",
    ],
    measures: [
      "Median time from enquiry to first agent contact",
      "Share of enquiries with no assigned owner",
      "Listings updated by agents without admin help",
    ],
    projects: ["orelp"],
    faqs: [
      {
        q: "Can you migrate an existing WordPress property site without losing listings?",
        a: "Yes, this is work we have done. For Orelp we moved a WordPress/WPL marketplace to Next.js and Supabase, rebuilding the relationships between listings, accounts and related records, across roughly 350,000 database rows. Every migration starts with agreeing which records must survive and how you will check them.",
      },
      {
        q: "Can the portal send leads to the CRM we already use?",
        a: "Usually, if your CRM has an API or an inbound webhook. If it doesn't, we can build a lightweight lead view inside the portal instead. We check your CRM's integration options before quoting.",
      },
      {
        q: "Do you build portals for both India and overseas markets?",
        a: "Yes. Orelp serves India and the UAE. Currency, locality structure and language needs are agreed during discovery.",
      },
    ],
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
    seo: {
      title: "Healthcare Website and Clinic Software Development",
      description:
        "Websites for doctors and clinics, appointment requests, front-desk tools and routine-question assistants that hand clinical questions to staff.",
    },
    intro:
      "For a clinic or a consultant, the website is often the first conversation with a patient. It needs to explain who you are, what you treat and how to book, and it should reduce front-desk calls rather than add to them. Anything involving medical judgement stays with your staff.",
    firstProject: {
      project: "Offer appointment requests online and route routine questions to the front desk.",
      question: "Which requests must always be reviewed by a staff member?",
    },
    workflow: {
      title: "An appointment request, handled without a phone call",
      steps: [
        "A patient picks a service and a preferred time on the website.",
        "Routine questions such as opening hours or parking are answered from approved content.",
        "Anything clinical is not answered automatically; it is routed to the front desk.",
        "Staff confirm the slot, and the patient receives a confirmation and a reminder.",
      ],
    },
    discovery: [
      "What share of front-desk calls are bookings, reschedules or routine questions?",
      "Which booking or practice-management system do you already use?",
      "Which questions must never be answered automatically?",
      "What privacy and data-handling rules apply in your country and specialty?",
    ],
    measures: [
      "Calls per day for routine questions",
      "Appointment requests made online",
      "No-show rate after reminders are introduced",
    ],
    projects: ["murali-somasundaram"],
    faqs: [
      {
        q: "Do you build patient-facing websites for doctors and surgeons?",
        a: "Yes. We built the private practice website for a London consultant surgeon, Mr Murali Somasundaram. That project is a website; it did not include clinical or patient-record software.",
      },
      {
        q: "Are your healthcare systems certified for HIPAA, GDPR or similar rules?",
        a: "We don't hold healthcare certifications. We design with data minimisation, access control and consent in mind, and we recommend that your compliance adviser reviews anything that stores patient data before launch.",
      },
      {
        q: "Can a chatbot answer medical questions?",
        a: "We don't recommend it. A clinic assistant should answer routine, approved questions and pass anything clinical to a person.",
      },
    ],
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
    seo: {
      title: "E-commerce Website and App Development",
      description:
        "Custom storefronts, Razorpay checkout, pincode delivery checks, order and stock dashboards, and React Native apps that share one catalogue and order system.",
    },
    intro:
      "An online order touches more than the storefront: payment, stock, packing, delivery and the customer asking where it is. We build the storefront and the staff tools behind it so one order moves cleanly from checkout to dispatch.",
    firstProject: {
      project: "Check delivery eligibility before checkout and share order status with buyers.",
      question: "Where do customers most often need help after paying?",
    },
    workflow: {
      title: "One order, from checkout to packing slip",
      steps: [
        "The buyer enters a pincode and sees whether delivery is available before adding to cart.",
        "Checkout takes an online payment or cash on delivery.",
        "Stock is reserved, and the order appears in the staff queue awaiting packing.",
        "Staff print the packing slip and mark the order dispatched.",
        "The buyer tracks the order without contacting support.",
      ],
    },
    discovery: [
      "Where do staff currently enter the same order details twice?",
      "Which payment methods and delivery partners do you use?",
      "Do you sell on marketplaces as well as your own site?",
      "Is a mobile app needed now, or would a fast mobile website do?",
    ],
    measures: [
      "Orders needing manual correction",
      "Order-status questions to support per week",
      "Checkout completion rate",
    ],
    projects: ["sanjay-kohlu-wale", "dps-floral-flowers"],
    faqs: [
      {
        q: "Should I use Shopify or a custom e-commerce build?",
        a: "Shopify suits many stores and is quicker to launch. A custom build becomes worth it when you need rules a platform handles poorly, such as pincode-level delivery, shared stock with an app, or staff workflows specific to your business. We'll tell you if a platform is the better fit.",
      },
      {
        q: "Can the website and mobile app share the same orders and stock?",
        a: "Yes. For Sanjay Kohlu Wale, the React Native app shares the same catalogue, accounts and orders as the storefront.",
      },
      {
        q: "Do you integrate Razorpay and cash on delivery?",
        a: "Yes, both are used in a live client store we built.",
      },
    ],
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
    seo: {
      title: "Education Software and Exam Platform Development",
      description:
        "Course portals, mock-test platforms, attendance tools and admissions websites for schools, coaching institutes and EdTech teams.",
    },
    intro:
      "Education software has to work for people with very different jobs: students practising, parents checking progress, staff marking attendance and admissions teams answering enquiries. We build the portal, the practice tools and the admin views around those roles.",
    firstProject: {
      project: "Build a course portal, mock-exam module or staff attendance view.",
      question: "What must a student be able to finish in one session?",
    },
    workflow: {
      title: "A mock test that teaches, not just scores",
      steps: [
        "A candidate picks an exam and starts a timed mock test.",
        "Answers are saved as they go, so a dropped connection doesn't lose progress.",
        "Results show the score and the questions answered incorrectly.",
        "The candidate reviews mistakes and retries weak topics.",
      ],
    },
    discovery: [
      "Who are the users: students, parents, teachers, admins?",
      "Which records are kept on paper or in spreadsheets today?",
      "How many students use the system at once, for example during an exam window?",
      "Where do admissions enquiries arrive, and who follows them up?",
    ],
    measures: [
      "Admissions enquiries followed up within a day",
      "Staff time spent compiling attendance reports",
      "Tests completed per active student",
    ],
    projects: ["makemeprepare", "attendance-management-system"],
    faqs: [
      {
        q: "Have you built an exam-practice platform?",
        a: "Yes. MakeMePrepare is a client platform for UPSC, SSC, banking and railway candidates, with mock tests and tools to review mistakes.",
      },
      {
        q: "Can you build an attendance management system?",
        a: "Yes. Our portfolio includes a cloud attendance system, which was an academic project. For a school or institute we'd scope it around your timetable, reporting and parent communication.",
      },
    ],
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
    seo: {
      title: "Travel and Hotel Booking Website Development",
      description:
        "Direct booking websites, availability and reservation tools, multi-vendor travel platforms and guest-question assistants for travel and hospitality businesses.",
    },
    intro:
      "Direct bookings depend on trust and speed: guests need to see availability, understand the price and confirm without waiting for a reply. We build booking flows, vendor platforms and assistants that answer routine guest questions.",
    firstProject: {
      project: "Show availability and allow direct reservations or vendor listings.",
      question: "Who confirms that a room or service is actually available?",
    },
    workflow: {
      title: "A direct booking request",
      steps: [
        "A guest picks dates and sees current availability and price.",
        "They submit a booking and pay, or request confirmation for manual approval.",
        "Staff or the vendor confirm; the guest receives a confirmation message.",
        "Routine questions before arrival are answered from approved information.",
      ],
    },
    discovery: [
      "Which booking platforms do you use today, and do they need to stay in sync?",
      "Is availability confirmed instantly or by a person?",
      "Which channels do guests use to ask questions: WhatsApp, email, phone?",
      "Do you need payment at booking, a deposit or pay on arrival?",
    ],
    measures: [
      "Share of bookings made directly",
      "Time to confirm a booking request",
      "Guest questions answered without staff",
    ],
    projects: ["tripnexus"],
    faqs: [
      {
        q: "Can a direct booking site stay in sync with third-party platforms?",
        a: "It depends on the platforms and their channel-manager or API options. We check this first, because double bookings are the biggest risk in this kind of project.",
      },
      {
        q: "Have you built a travel platform?",
        a: "TripNexus, our own product, brings travel vendors and discovery into one platform. It is a personal product, not client work.",
      },
    ],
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
    seo: {
      title: "Logistics and Delivery Software Development",
      description:
        "Dispatch queues, driver assignment, customer tracking pages and rescheduling workflows for logistics and delivery businesses, built around how your team works.",
    },
    intro:
      "Delivery operations often run on calls and group chats because the software doesn't match how dispatch actually works. We build assignment queues for dispatchers, simple status updates for drivers and tracking pages so customers stop calling to ask.",
    firstProject: {
      project: "Give dispatchers an assignment queue and customers a tracking page.",
      question: "What happens today when a delivery fails on the first attempt?",
    },
    workflow: {
      title: "A failed delivery, rescheduled cleanly",
      steps: [
        "The driver marks the delivery as failed with a reason.",
        "The customer gets a message with options to rebook.",
        "The customer's choice creates a reschedule request for the dispatcher.",
        "The dispatcher approves it, and the job returns to the assignment queue.",
      ],
    },
    discovery: [
      "How are jobs assigned to drivers today?",
      "Do drivers have smartphones, and is connectivity reliable on their routes?",
      "Which systems hold orders before they reach dispatch?",
      "What information do customers ask for most?",
    ],
    measures: [
      "Calls from customers asking for status",
      "Time from failed delivery to rebooked slot",
      "Jobs assigned without a phone call",
    ],
    projects: [],
    faqs: [
      {
        q: "Do you have logistics clients?",
        a: "Not yet. We include logistics because dispatch, tracking and status workflows use the same building blocks as the order and booking systems we have built. We'd start with a small, well-defined first release.",
      },
      {
        q: "Can an AI agent reschedule deliveries?",
        a: "It can collect the customer's choice and prepare the change. We recommend a dispatcher approves it until the rules are proven.",
      },
    ],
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
    seo: {
      title: "Websites and CRM for Professional Services Firms",
      description:
        "Service websites, structured enquiry forms, proposal follow-up and search visibility for consultants, agencies, advisers and other professional firms.",
    },
    intro:
      "For a consultancy, agency or practice, a lost lead usually isn't lost on the website; it's lost in an inbox while a proposal waits. We build websites that explain the service clearly and the follow-up system behind them.",
    firstProject: {
      project: "Connect service pages, enquiry forms and proposal reminders.",
      question: "How long does a qualified lead wait for a proposal?",
    },
    workflow: {
      title: "From enquiry to proposal follow-up",
      steps: [
        "A visitor enquires from the relevant service page, so the source is known.",
        "The enquiry lands in a pipeline with an owner and a due date.",
        "A proposal is sent and logged against the lead.",
        "If there is no reply after an agreed time, the owner gets a reminder.",
      ],
    },
    discovery: [
      "Which services bring the most valuable clients?",
      "Where are leads and proposals tracked today?",
      "Who decides whether an enquiry is qualified?",
      "Which questions do prospects ask before they book a call?",
    ],
    measures: [
      "Time from enquiry to proposal",
      "Proposals without a follow-up",
      "Enquiries by source page",
    ],
    projects: ["nxdigi", "matthew-freeman-music", "syniaa"],
    faqs: [
      {
        q: "Do I need a custom CRM, or can I use an existing one?",
        a: "If an existing CRM fits your sales stages, connect your website to it first. Custom is worth considering when your rules, permissions or reporting can't be handled by the tools you have.",
      },
      {
        q: "Can you build a website that takes booking enquiries?",
        a: "Yes. Matthew Freeman Music, a client site, presents performance packages and collects booking enquiries.",
      },
    ],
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
    seo: {
      title: "Gym and Studio Booking Software Development",
      description:
        "Class booking, membership management, renewal reminders and trial sign-up flows for gyms, studios and wellness businesses.",
    },
    intro:
      "Studios and gyms lose revenue in small ways: an empty spot after a late cancellation, a membership that lapses without a reminder, a trial enquiry nobody answers. We build booking and membership tools that handle those moments.",
    firstProject: {
      project: "Manage memberships, class capacity and renewal reminders.",
      question: "How do you fill a place when someone cancels?",
    },
    workflow: {
      title: "A cancelled class spot, refilled",
      steps: [
        "A member cancels a booked class from their account.",
        "The first person on the waitlist is offered the spot.",
        "If they don't accept within the set time, the next person is offered it.",
        "The front desk sees the final class list without making calls.",
      ],
    },
    discovery: [
      "How are bookings and memberships managed today?",
      "What is your cancellation policy, and is it enforced?",
      "Which payment methods do members use?",
      "Where do trial enquiries come from?",
    ],
    measures: [
      "Class fill rate",
      "Memberships renewed before expiry",
      "Trial enquiries answered the same day",
    ],
    projects: ["gym-class-booking"],
    faqs: [
      {
        q: "Have you built class-booking software?",
        a: "Gym Class Booking, one of our own products, covers membership and scheduling. It is a personal product rather than client work.",
      },
    ],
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
    seo: {
      title: "Retail Website, Catalogue and Inventory Software",
      description:
        "Searchable product catalogues, stock linked to store records, billing and supplier tools, and local search visibility for shops and multi-outlet retailers.",
    },
    intro:
      "A retailer's customers increasingly check online before visiting. The catalogue needs to be searchable, the stock figure needs to be right and the shop needs to be easy to find. We build catalogues and the inventory tools that keep them accurate.",
    firstProject: {
      project: "Publish a searchable catalogue and link stock to store records.",
      question: "Which system holds the correct quantity for each outlet?",
    },
    workflow: {
      title: "Keeping the online catalogue honest",
      steps: [
        "Staff record a sale or delivery in the store system.",
        "Stock for that outlet updates automatically.",
        "The online catalogue shows availability by outlet.",
        "Low-stock items appear on a reorder list for the buyer.",
      ],
    },
    discovery: [
      "How many outlets and how many products do you manage?",
      "Where is stock recorded today, and how often is it wrong?",
      "Do customers buy online, reserve online or just browse?",
      "Is your business listed consistently on Google and maps services?",
    ],
    measures: [
      "Stock corrections per week",
      "Catalogue visits that lead to calls or visits",
      "Time spent on manual stock counts",
    ],
    projects: ["dps-floral-flowers", "sanjay-kohlu-wale"],
    faqs: [
      {
        q: "Can you help a local shop appear in local search?",
        a: "We can improve the site, its local content and structured data, and help keep your business details consistent across listings. Rankings and map placement are never guaranteed.",
      },
    ],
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
    seo: {
      title: "MVP and SaaS Product Development for Startups",
      description:
        "First releases built around one complete paid workflow, with accounts, team permissions and billing, plus launch pages and AI features where they help.",
    },
    intro:
      "An early product needs one workflow that a customer will pay for, built properly enough that it doesn't need rewriting when the second customer arrives. We scope the first release around that workflow and the account, permission and billing basics that support it.",
    firstProject: {
      project: "Launch one complete paid workflow with account and billing controls.",
      question: "Which action shows that a new customer has received value?",
    },
    workflow: {
      title: "A first release that can take payment",
      steps: [
        "A visitor signs up from the launch page and creates a workspace.",
        "They complete the core task the product exists for.",
        "They invite a teammate with a defined role.",
        "They choose a plan and pay; access is controlled by the subscription.",
      ],
    },
    discovery: [
      "What is the one task a customer will pay for?",
      "Who are the first ten customers, and how will you reach them?",
      "Do customers work alone or in teams with different permissions?",
      "What must be true before you charge money?",
    ],
    measures: [
      "Sign-ups that complete the core task",
      "Time to first value for a new account",
      "Trial-to-paid conversion",
    ],
    projects: ["makemeprepare", "tripnexus"],
    faqs: [
      {
        q: "How big should an MVP be?",
        a: "Small enough to ship, complete enough to charge for. We usually scope one end-to-end workflow plus sign-up, permissions and billing, and leave everything else for after you have feedback.",
      },
      {
        q: "Can you add AI features to a SaaS product?",
        a: "Yes, where they help users complete a task. We define what the AI may read, what it may do and how a person corrects it.",
      },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
