import type { Service } from "./types";

export const servicesB: Service[] = [
  // ---------------------------------------------------------------------------
  // 08 — Agentic Platform Development
  // ---------------------------------------------------------------------------
  {
    slug: "agentic-platform-development",
    number: "08",
    category: "ai",
    name: "Agentic Platform Development",
    short: "Agentic Platforms",
    preview: "agentic",
    summary:
      "Multi-agent platforms that coordinate several AI agents, your tools and your people across long-running business workflows.",
    seo: {
      title: "Agentic Platform Development for Multi-Agent AI",
      description:
        "An AI agent development company building multi-agent platforms with orchestration, tool calling, agent memory, human approval steps and monitoring built in.",
    },
    hero: {
      eyebrow: "Agentic platforms",
      title: "One platform where your AI agents work together",
      italic: "work together",
      lede:
        "When a single assistant is no longer enough, you need agents that hand work to each other, share context and know when to stop and ask a person. We design and build the platform that coordinates them, with the controls your team needs to trust it.",
    },
    problem: {
      heading: "Isolated AI experiments rarely survive contact with real operations",
      body:
        "Many teams already have a prompt here and a script there, each doing one narrow job. Nothing connects them, nobody can see what they did yesterday, and there is no safe point where a person can review a decision before it goes out. The result is AI that is useful in a demo and nervous-making in production.",
      pains: [
        "Separate AI tools that cannot pass work or context to one another",
        "No record of what an agent decided, which data it used or why",
        "No approval step before actions that affect customers or money",
        "No way to tell whether a change to a prompt or model made things better or worse",
      ],
    },
    overview: [
      "An agentic platform is the layer that sits above individual agents. It decides which agent handles which part of a job, gives each one the tools and data it is allowed to use, keeps shared memory between steps and records everything that happens. Think of it as the operations floor where planning, research, drafting and checking agents each do their part of a larger workflow.",
      "We build these platforms around your existing systems rather than replacing them. Agents call your APIs through defined tools, read from a knowledge base you control, and pause for human approval wherever you decide the risk is too high to run unattended. Monitoring and evaluation are part of the build from the start, so you can see cost, quality and failure points instead of guessing.",
    ],
    deliverables: [
      "Multi-agent AI platforms",
      "AI orchestration",
      "Tool calling",
      "Function calling",
      "AI workflow management",
      "Agent memory",
      "Knowledge base integration",
      "Human approval workflows",
      "Agent monitoring",
      "AI performance evaluation",
    ],
    features: [
      {
        title: "Orchestration you can read",
        body: "Workflows are modelled as explicit graphs of steps and agents, so anyone on the team can see how a job moves from intake to completion and where it can branch.",
      },
      {
        title: "Typed tools and function calls",
        body: "Each agent gets a defined set of tools with validated inputs and outputs, limiting what it can do to the actions you have approved.",
      },
      {
        title: "Short- and long-term memory",
        body: "Agents keep context within a task and can recall relevant history across tasks, stored in your own database rather than inside a vendor's black box.",
      },
      {
        title: "Knowledge base connections",
        body: "Documents, policies and records are indexed for retrieval so agents answer and act from your information, with sources attached.",
      },
      {
        title: "Approval gates",
        body: "Sensitive steps such as sending, paying, publishing or deleting can be routed to a named person who approves, edits or rejects before anything happens.",
      },
      {
        title: "Monitoring and evaluation",
        body: "Traces, token costs, latency and test-set scores are logged per run, so prompt and model changes are measured rather than judged by feel.",
      },
    ],
    benefits: [
      {
        title: "Work that spans several steps",
        body: "Jobs that need research, drafting, checking and filing can run as one coordinated flow instead of a chain of copy and paste.",
      },
      {
        title: "Control stays with your team",
        body: "Permissions, approval points and audit trails mean people decide where automation ends and judgement begins.",
      },
      {
        title: "Freedom to change models",
        body: "A model-agnostic design lets you move between providers such as OpenAI and Google Gemini as pricing, quality or policy needs shift.",
      },
      {
        title: "Fewer surprises in production",
        body: "Evaluation suites and monitoring catch regressions before customers notice them, and make failures easier to diagnose.",
      },
    ],
    useCases: [
      {
        title: "Tender response preparation",
        body: "A consultancy could use a research agent to pull requirements from a tender pack, a drafting agent to assemble answers from past material, and a review agent to flag gaps, with a partner approving the final document.",
      },
      {
        title: "Supplier onboarding",
        body: "A distributor might have agents collect supplier documents, check them against compliance rules, create records in the ERP and escalate anything incomplete to the procurement team.",
      },
      {
        title: "Content operations",
        body: "A publisher could coordinate agents that brief, draft, fact-check against a source library and format articles, while editors sign off every piece before it goes live.",
      },
      {
        title: "Internal service desk",
        body: "A growing company might route staff requests to specialist agents for IT, HR and finance questions, each limited to its own systems, with unresolved cases handed to the right person.",
      },
    ],
    stack: [
      "OpenAI API",
      "Google Gemini",
      "LangGraph",
      "TypeScript / Node.js",
      "Python",
      "PostgreSQL + pgvector",
      "Supabase",
      "Redis",
    ],
    process: [
      { title: "Discovery", body: "We map the workflow end to end, identify which steps need judgement, and agree where agents should act alone and where a person must approve." },
      { title: "Strategy & Planning", body: "We define the agents, their tools, data access and failure handling, and choose models and an orchestration approach that suit the workload and budget." },
      { title: "UI/UX Design", body: "We design the operator console where your team reviews approvals, inspects agent runs and adjusts settings without touching code." },
      { title: "Development", body: "We build the orchestration graph, tool integrations, memory store and knowledge base retrieval, wiring each agent to your systems through scoped credentials." },
      { title: "Testing & Quality Assurance", body: "We run the platform against an evaluation set of real-world cases, test failure and timeout paths, and check that permissions hold under edge cases." },
      { title: "Deployment", body: "We release in stages, starting with approvals required on every action, and loosen controls only where the evidence supports it." },
      { title: "Support & Growth", body: "We monitor quality and cost, refine prompts and tools, and add new agents or workflows as your team finds the next job worth automating." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "How is an agentic platform different from a single AI agent?",
        a: "A single agent handles one job with one set of tools. A platform coordinates several agents, shares memory between them, manages approvals and records every run. It makes sense when your workflow has distinct stages that benefit from specialised agents.",
      },
      {
        q: "Can people stay in control of what the agents do?",
        a: "Yes. We build approval steps into the workflow wherever you choose, so actions such as sending emails, updating records or committing spend wait for a named person. Every decision is logged with the inputs the agent used.",
      },
      {
        q: "Where is our data stored, and is it used to train models?",
        a: "Memory, logs and your knowledge base live in a database you control. We use model provider settings and agreements that exclude your data from training where the provider offers it, and we limit what each agent can read to what its task needs.",
      },
      {
        q: "How much does an agentic platform cost and how long does it take?",
        a: "It depends on the number of agents, the systems they connect to and how much approval and monitoring you need. We usually recommend starting with one well-defined workflow, then scoping cost and timeline once we understand it in detail.",
      },
    ],
    related: ["ai-agent-development", "ai-bot-development", "custom-software-development"],
  },

  // ---------------------------------------------------------------------------
  // 09 — AI Bot Development
  // ---------------------------------------------------------------------------
  {
    slug: "ai-bot-development",
    number: "09",
    category: "ai",
    name: "AI Bot Development",
    short: "AI Bots",
    preview: "bot",
    summary:
      "Task-specific AI bots that read documents, extract data, research and complete defined jobs using your business data.",
    seo: {
      title: "AI Bot Development for Business Tasks",
      description:
        "Custom AI bots for business process automation: document processing, data extraction, research and lead qualification, connected to your data and tools.",
    },
    hero: {
      eyebrow: "AI bots",
      title: "AI bots built for the jobs your team repeats",
      italic: "jobs your team repeats",
      lede:
        "Some work is too varied for a simple script but too routine to deserve a person's full attention. We build focused AI bots that handle those tasks reliably, using your documents, your rules and your systems.",
    },
    problem: {
      heading: "Skilled people spend hours on work a well-briefed bot could handle",
      body:
        "Reading invoices, summarising reports, pulling figures out of PDFs, checking leads against criteria: these jobs need some understanding, so they never got automated. They end up spread across your team, done slightly differently each time and squeezed in between work that matters more.",
      pains: [
        "Manual copying of data from documents and emails into systems",
        "Research tasks that take hours and vary in quality",
        "Leads sitting unqualified until someone has time to look",
        "Generic AI tools that do not know your products, policies or terminology",
      ],
    },
    overview: [
      "An AI bot is a focused assistant built for a defined task. Unlike a general chat tool, it knows exactly what job it is doing, what good output looks like and where the result should go. It might read a contract and return key clauses in a fixed format, or check every new enquiry against your ideal customer profile and score it.",
      "We build bots that work inside your existing processes. They pick up work from an inbox, a folder, a form or an API, use language models from providers such as OpenAI and Google Gemini to interpret it, and write structured results back to your CRM, spreadsheet or database. Where confidence is low, the bot flags the item for a person rather than guessing.",
    ],
    deliverables: [
      "Custom AI bots",
      "Business-specific AI assistants",
      "Document processing bots",
      "Data extraction bots",
      "Research assistants",
      "Lead qualification bots",
      "Internal productivity bots",
      "Intelligent task execution",
      "Business data integration",
    ],
    features: [
      {
        title: "Structured output, every time",
        body: "Bots return data in the exact fields and formats your systems expect, validated before it is saved, so downstream work does not break.",
      },
      {
        title: "Document understanding",
        body: "PDFs, scans, spreadsheets and emails are parsed and interpreted, including tables and handwritten notes where the source quality allows.",
      },
      {
        title: "Grounded in your knowledge",
        body: "Bots reference your product data, policies and past decisions, so their output reflects how your business actually works.",
      },
      {
        title: "Confidence-based review",
        body: "Uncertain results are routed to a review queue with the source highlighted, so a person checks only what needs checking.",
      },
      {
        title: "Triggers that fit your workflow",
        body: "Bots can run on a schedule, when a file lands, when an email arrives or when someone asks in Slack or Teams.",
      },
      {
        title: "Privacy-aware handling",
        body: "Sensitive fields can be masked before they reach a model, and access to source data is limited to what the bot's task requires.",
      },
    ],
    benefits: [
      {
        title: "Time back for skilled staff",
        body: "People move from processing routine items to reviewing exceptions and handling the cases that need experience.",
      },
      {
        title: "Consistent results",
        body: "The same rules and format apply to every item, reducing the variation that creeps in when tasks are shared around.",
      },
      {
        title: "Faster turnaround",
        body: "Work that waited in a queue for someone's free afternoon can be processed as soon as it arrives.",
      },
      {
        title: "Data you can use",
        body: "Information locked in documents and inboxes becomes structured records you can search, report on and act upon.",
      },
    ],
    useCases: [
      {
        title: "Invoice and purchase order capture",
        body: "A wholesaler could have a bot read supplier invoices from a shared inbox, match them to purchase orders and post the line items to the accounts system, flagging mismatches for the finance team.",
      },
      {
        title: "Market research briefings",
        body: "A product team might ask a research bot to gather public information on competitors, summarise pricing pages and produce a weekly briefing with sources linked.",
      },
      {
        title: "Inbound lead scoring",
        body: "A B2B services firm could have every web enquiry enriched and scored against agreed criteria, with high-fit leads sent straight to a sales owner.",
      },
      {
        title: "Policy question assistant",
        body: "An operations team might use an internal bot that answers staff questions from the employee handbook and process documents, citing the relevant section each time.",
      },
    ],
    stack: [
      "OpenAI API",
      "Google Gemini",
      "Python",
      "Node.js",
      "PostgreSQL + pgvector",
      "Supabase",
      "Google Document AI",
      "Zapier / Make webhooks",
    ],
    process: [
      { title: "Discovery", body: "We sit with the people doing the task today, collect real examples and agree what a correct result looks like." },
      { title: "Strategy & Planning", body: "We define inputs, outputs, review thresholds and integrations, and decide which model and extraction approach best fits the documents involved." },
      { title: "UI/UX Design", body: "We design the review queue and any interface staff use to trigger the bot, check its work and correct mistakes." },
      { title: "Development", body: "We build the bot's prompts, parsing and validation logic, and connect it to the inboxes, storage and systems it reads from and writes to." },
      { title: "Testing & Quality Assurance", body: "We measure accuracy against a labelled set of your real examples and tune the bot until the error rate and review rate are acceptable to you." },
      { title: "Deployment", body: "We run the bot alongside the current manual process first, comparing results before it takes over the routine volume." },
      { title: "Support & Growth", body: "We watch accuracy over time, update the bot as documents and rules change, and extend it to related tasks when it proves itself." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "What is the difference between an AI bot and a chatbot?",
        a: "A chatbot is built for conversation with customers or staff. An AI bot is built to complete a task, such as processing a document or qualifying a lead, and often works in the background without anyone chatting to it.",
      },
      {
        q: "How accurate will the bot be?",
        a: "Accuracy depends on the task and the quality of the source material. We test against your own examples before launch, share the results with you, and route low-confidence items to a person so errors are caught rather than passed on.",
      },
      {
        q: "Is it safe to send our documents to an AI model?",
        a: "We choose provider plans and settings that do not use your data for training where available, mask sensitive fields where possible and keep processed data in storage you control. If a task involves regulated data, we discuss options such as regional hosting before building.",
      },
      {
        q: "Can the bot work with our existing software?",
        a: "Usually, yes. If your system has an API, a database we can access safely, or accepts imports, the bot can write results to it. We confirm the integration route during discovery.",
      },
    ],
    related: ["ai-agent-development", "chatbot-development", "crm-development"],
  },

  // ---------------------------------------------------------------------------
  // 10 — Chatbot Development
  // ---------------------------------------------------------------------------
  {
    slug: "chatbot-development",
    number: "10",
    category: "ai",
    name: "Chatbot Development",
    short: "Chatbots",
    preview: "chat",
    summary:
      "Website and WhatsApp chatbots that answer from your own content, capture leads, book appointments and hand over to a person when needed.",
    seo: {
      title: "AI Chatbot Development for Website and WhatsApp",
      description:
        "AI chatbot development for websites and WhatsApp: RAG-based answers from your content, lead capture, bookings, CRM integration and handover to your team.",
    },
    hero: {
      eyebrow: "Chatbots",
      title: "Chatbots that answer like someone who knows your business",
      italic: "knows your business",
      lede:
        "Customers ask the same questions at all hours, on your website and on WhatsApp. We build chatbots that answer from your own content, take bookings and pass the conversation to a real person when it needs one.",
    },
    problem: {
      heading: "Customers wait, and your team answers the same question again",
      body:
        "Enquiries arrive outside office hours, in different languages and across several channels. Old rule-based chatbots frustrate people with rigid menus, while generic AI tools can invent answers that are not true for your business.",
      pains: [
        "Repetitive questions taking up support and sales time",
        "Leads lost because nobody replied in the evening or at the weekend",
        "Menu-driven bots that trap customers in loops",
        "Worry that an AI chatbot will make up prices or policies",
      ],
    },
    overview: [
      "A modern chatbot uses retrieval-augmented generation, or RAG: before answering, it searches your own help articles, product data and policies, and replies using only what it finds. That keeps answers specific to your business and lets the bot say it does not know rather than invent something. It can also collect details, check availability and create a booking or a CRM record as part of the conversation.",
      "We build chatbots for your website and for the WhatsApp Business Platform, with the same knowledge behind both. Conversations can switch to a person on your team at any point, with the full history attached, and we set clear rules on what the bot may and may not discuss. Chat logs are stored securely, personal data is handled in line with your privacy policy, and you can review conversations to improve answers over time.",
    ],
    deliverables: [
      "Website chatbots",
      "WhatsApp chatbots",
      "Customer support chatbots",
      "Sales chatbots",
      "E-commerce chatbots",
      "FAQ assistants",
      "Multilingual chatbots",
      "RAG-based chatbots",
      "CRM integration",
      "Human handover",
      "Appointment booking",
    ],
    features: [
      {
        title: "Answers from your own content",
        body: "The chatbot searches your help centre, product catalogue and documents before replying, and can link to the source page it used.",
      },
      {
        title: "Website and WhatsApp",
        body: "One knowledge base serves a branded web widget and a WhatsApp number, so customers get consistent answers wherever they ask.",
      },
      {
        title: "Handover to a person",
        body: "When a customer asks for a human, gets frustrated or raises something sensitive, the chat moves to your team with the conversation so far.",
      },
      {
        title: "Bookings and lead capture",
        body: "The bot can check calendar availability, book appointments and collect contact details, then create the record in your CRM.",
      },
      {
        title: "Multilingual replies",
        body: "Customers can write in their own language and receive answers in it, drawn from the same approved content.",
      },
      {
        title: "Guardrails and review",
        body: "Topic limits, tone settings and a conversation log let you control what the bot says and improve weak answers.",
      },
    ],
    benefits: [
      {
        title: "Replies at any hour",
        body: "Common questions get an answer straight away, including evenings, weekends and holidays.",
      },
      {
        title: "Your team handles fewer repeats",
        body: "Staff spend their time on complex cases and warm leads instead of the same five questions.",
      },
      {
        title: "Fewer missed enquiries",
        body: "Visitors who would have left can book, leave their details or get pointed to the right product.",
      },
      {
        title: "Insight into what customers ask",
        body: "Conversation logs show the questions people actually have, which helps you improve your website, products and FAQs.",
      },
    ],
    useCases: [
      {
        title: "Clinic appointment booking",
        body: "A dental clinic could let patients ask about treatments and book a slot on WhatsApp, with questions about symptoms handed straight to reception.",
      },
      {
        title: "Online shop assistant",
        body: "An e-commerce brand might use a website chatbot to answer sizing and delivery questions, suggest products from the catalogue and check order status.",
      },
      {
        title: "Software support first line",
        body: "A SaaS company could have a chatbot answer from its documentation, collect account details and open a ticket for the support team when it cannot resolve the issue.",
      },
      {
        title: "Property enquiry qualification",
        body: "An estate agency might use a chatbot to ask budget, location and timing questions, then pass qualified buyers to an agent with a summary.",
      },
    ],
    stack: [
      "OpenAI API",
      "Google Gemini",
      "WhatsApp Business Platform",
      "Next.js",
      "Node.js",
      "PostgreSQL + pgvector",
      "Supabase",
      "Google Calendar API",
    ],
    process: [
      { title: "Discovery", body: "We review the questions customers ask most, the channels they use and the points where a person must take over." },
      { title: "Strategy & Planning", body: "We decide the bot's scope, gather and clean the content it will answer from, and plan integrations with your CRM, calendar or shop." },
      { title: "UI/UX Design", body: "We design the chat widget, conversation flows, tone of voice and the handover experience so the bot feels like part of your brand." },
      { title: "Development", body: "We build the retrieval pipeline, chat interface, WhatsApp connection and integrations, along with the agent inbox your team uses for handovers." },
      { title: "Testing & Quality Assurance", body: "We test the bot with real questions, awkward phrasing, other languages and attempts to push it off topic, then fix weak or incorrect answers." },
      { title: "Deployment", body: "We launch on your website and WhatsApp number, set up monitoring and train your team on handover and content updates." },
      { title: "Support & Growth", body: "We review conversation logs, fill knowledge gaps and add new capabilities such as order tracking or payments when they make sense." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "Will the chatbot make up answers?",
        a: "We design it to answer only from your approved content and to say when it does not know, offering a handover instead. No AI system is perfect, so we also test thoroughly before launch and let you review conversations afterwards.",
      },
      {
        q: "Can a customer talk to a real person?",
        a: "Yes. Customers can ask for a person at any time, and the bot can also hand over automatically for complaints, sensitive topics or questions it cannot answer. Your team sees the full conversation when they pick it up.",
      },
      {
        q: "How do you handle customer data and privacy?",
        a: "Conversations are stored in a database you control, access is restricted to your team, and we collect only the details the bot needs. We can add consent messages and retention rules to match your privacy policy and local regulations.",
      },
      {
        q: "Do you build WhatsApp chatbots as well as website chatbots?",
        a: "Yes. We connect to the official WhatsApp Business Platform, which requires a verified business account and follows Meta's messaging policies. The same knowledge base can power both your website widget and WhatsApp.",
      },
    ],
    related: ["ai-bot-development", "ai-agent-development", "website-development"],
  },

  // ---------------------------------------------------------------------------
  // 11 — AI Agent Development
  // ---------------------------------------------------------------------------
  {
    slug: "ai-agent-development",
    number: "11",
    category: "ai",
    name: "AI Agent Development",
    short: "AI Agents",
    preview: "agent",
    summary:
      "AI agents that plan and carry out multi-step work, such as following up leads or booking appointments, across your business applications.",
    seo: {
      title: "AI Agent Development Company for US and European Businesses",
      description:
        "An AI agent development company and AI automation agency building agents for sales, support, bookings and follow-ups, with human-in-the-loop approvals.",
    },
    hero: {
      eyebrow: "AI agents",
      title: "AI agents that do the work, not just talk",
      italic: "do the work",
      lede:
        "An AI agent is given a goal, decides the steps and uses your tools to carry them out. We build agents for sales, support and operations that act within clear limits and check with your team before anything important happens.",
    },
    problem: {
      heading: "Follow-ups slip and routine steps wait for someone to have time",
      body:
        "Plenty of business work is a sequence: check the record, send a message, wait for a reply, update the system, book the next step. People are good at it but busy, so leads go cold, customers wait and records fall out of date.",
      pains: [
        "Leads that never receive a second or third follow-up",
        "Support requests that need several systems checked before anyone can reply",
        "Scheduling back-and-forth that eats into the working day",
        "Automation tools that break as soon as a situation is slightly different",
      ],
    },
    overview: [
      "Traditional automation follows fixed rules: if this happens, do that. An AI agent works towards a goal instead. Given an objective such as 'qualify this lead and book a call if they fit', it reads the context, chooses which tools to use, handles replies it did not expect and stops when the job is done or when it needs a person.",
      "We build agents with clear boundaries. Each one has a defined set of actions it may take in your CRM, calendar, helpdesk or email, and you decide which of those need human approval first. Every step is logged, data access is limited to what the agent's task needs, and the agent hands over to your team when a conversation or decision falls outside its remit.",
    ],
    deliverables: [
      "Autonomous AI agents",
      "AI sales agents",
      "AI customer support agents",
      "AI appointment booking agents",
      "AI lead qualification agents",
      "AI follow-up agents",
      "AI research agents",
      "AI workflow automation",
      "Business application integration",
      "Human-in-the-loop approvals",
    ],
    features: [
      {
        title: "Goal-driven planning",
        body: "Agents break an objective into steps, decide which tool to use next and adapt when a reply or result does not match the expected path.",
      },
      {
        title: "Connected to your applications",
        body: "Agents work through your CRM, helpdesk, calendar, email and databases using scoped API access rather than screen scraping.",
      },
      {
        title: "Human-in-the-loop approvals",
        body: "Draft messages, refunds, discounts or record changes can wait for approval, letting your team accept, edit or decline with one click.",
      },
      {
        title: "Follow-up that does not forget",
        body: "Agents track where each conversation stands and send timely, context-aware follow-ups until there is an outcome.",
      },
      {
        title: "Clear escalation rules",
        body: "Complaints, unusual requests and low-confidence decisions are passed to the right person with a summary of what has happened so far.",
      },
      {
        title: "Full activity log",
        body: "Every action the agent takes is recorded with its reasoning and inputs, giving you an audit trail and material to improve it.",
      },
    ],
    benefits: [
      {
        title: "Consistent follow-through",
        body: "Multi-step tasks are completed the same way every time, without depending on someone remembering.",
      },
      {
        title: "Faster response to customers",
        body: "Agents can act on new leads and requests as they arrive, rather than when the team next checks the queue.",
      },
      {
        title: "Your team focuses on judgement",
        body: "People spend their time on conversations and decisions that benefit from experience, not on routine steps.",
      },
      {
        title: "Automation that copes with variation",
        body: "Agents handle the small differences between cases that cause rigid rule-based workflows to fail.",
      },
    ],
    useCases: [
      {
        title: "Lead follow-up for a training provider",
        body: "A course provider could have an agent reply to every enquiry, answer questions about courses, follow up with those who go quiet and book a call with an adviser for interested prospects.",
      },
      {
        title: "Order issue resolution",
        body: "An online retailer might use a support agent that checks the order, courier status and returns policy, drafts a resolution and sends it once a team member approves any refund.",
      },
      {
        title: "Service appointment scheduling",
        body: "A home services company could let an agent agree visit times with customers by email or WhatsApp, check technician calendars and confirm the booking.",
      },
      {
        title: "Account research before sales calls",
        body: "A B2B sales team might have an agent research each prospect's company from public sources and the CRM, then prepare a short brief before every meeting.",
      },
    ],
    stack: [
      "OpenAI API",
      "Google Gemini",
      "LangGraph",
      "Node.js",
      "Python",
      "PostgreSQL",
      "HubSpot / Zoho CRM APIs",
      "WhatsApp Business Platform",
    ],
    process: [
      { title: "Discovery", body: "We define the agent's goal, the systems it must work with and the decisions that should always stay with a person." },
      { title: "Strategy & Planning", body: "We specify the agent's tools, permissions, escalation rules and success measures, and choose a model suited to the reasoning involved." },
      { title: "UI/UX Design", body: "We design the approval inbox, activity timeline and settings your team uses to supervise the agent day to day." },
      { title: "Development", body: "We build the agent's planning loop, tool integrations, memory and message templates, with scoped credentials for each connected application." },
      { title: "Testing & Quality Assurance", body: "We run the agent through realistic scenarios, including difficult customers and missing data, and confirm it escalates when it should." },
      { title: "Deployment", body: "We launch with approvals on every outbound action, then relax them step by step as you gain confidence in the agent's behaviour." },
      { title: "Support & Growth", body: "We review logs and outcomes, refine instructions and tools, and extend the agent to new tasks or channels." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "What can an AI agent do that a chatbot cannot?",
        a: "A chatbot mainly answers questions in a conversation. An agent takes actions towards a goal across several steps and systems, such as qualifying a lead, updating the CRM and booking a meeting, often without anyone starting a chat.",
      },
      {
        q: "Will the agent act without our permission?",
        a: "Only where you allow it. We usually start with every outbound action requiring approval, then let routine, low-risk steps run on their own once you are comfortable. Actions you consider sensitive can always require a person.",
      },
      {
        q: "What happens with our customer data?",
        a: "The agent accesses only the records and fields its task requires, through credentials we can revoke. Logs are stored in your environment, and we use model provider settings that exclude your data from training where offered.",
      },
      {
        q: "How long does it take to build an AI agent?",
        a: "It depends on the task, the number of systems involved and how much testing the risk level calls for. We scope each agent after discovery and give you a timeline based on that scope rather than a general estimate.",
      },
    ],
    related: ["agentic-platform-development", "chatbot-development", "crm-development"],
  },

  // ---------------------------------------------------------------------------
  // 12 — SEO
  // ---------------------------------------------------------------------------
  {
    slug: "seo",
    number: "12",
    category: "growth",
    name: "SEO — Search Engine Optimization",
    short: "SEO",
    preview: "seo",
    summary:
      "Technical, on-page and local SEO that helps the right people find your website on Google and turns search visits into enquiries.",
    seo: {
      title: "SEO Services: Technical, On-Page and Local SEO",
      description:
        "SEO and GEO services from a developer-led team: technical fixes, Core Web Vitals, structured data, local SEO and content optimisation with clear reporting.",
    },
    hero: {
      eyebrow: "Search engine optimisation",
      title: "SEO built into the site, not bolted on",
      italic: "not bolted on",
      lede:
        "Good rankings start with a website search engines can crawl, understand and trust. We combine engineering and content work to fix what holds your site back and make it easier for customers to find you.",
    },
    problem: {
      heading: "A good business can be invisible in search",
      body:
        "Slow pages, missing metadata, thin service pages and an unclaimed Google Business Profile all make it harder for search engines to understand what you offer. Meanwhile competitors with a tidier site appear first, even when your service is better.",
      pains: [
        "Pages that are not indexed or rank for the wrong terms",
        "Slow load times and poor Core Web Vitals on mobile",
        "Local customers finding competitors on Google Maps instead of you",
        "Reports full of numbers that do not connect to enquiries",
      ],
    },
    overview: [
      "SEO is the work of making your website easy for search engines to crawl and understand, and genuinely useful for the people searching. It covers the technical foundations, such as speed, indexing and structured data, the content on each page, and signals such as your Google Business Profile for local searches.",
      "Because we build websites as well as optimise them, we can fix technical issues directly in the code rather than leaving a list of recommendations. We research the terms your customers use, improve the pages that should rank for them, and set up Google Search Console and analytics so progress is measured against traffic and enquiries rather than vanity metrics.",
    ],
    deliverables: [
      "Technical SEO",
      "On-page SEO",
      "Keyword research",
      "Local SEO",
      "Google Business Profile optimisation",
      "Website audits",
      "Core Web Vitals optimisation",
      "Structured data",
      "Content optimisation",
      "Search Console integration",
      "Performance reporting",
    ],
    features: [
      {
        title: "Technical audit and fixes",
        body: "We check crawling, indexing, redirects, canonical tags, sitemaps and site structure, then fix the issues in your codebase or CMS.",
      },
      {
        title: "Core Web Vitals work",
        body: "We improve loading, responsiveness and layout stability through image handling, code splitting, caching and rendering changes.",
      },
      {
        title: "Keyword and intent research",
        body: "We find the searches your customers make, group them by intent and map each group to the page best placed to answer it.",
      },
      {
        title: "On-page optimisation",
        body: "Titles, headings, internal links and copy are refined so each page clearly matches what searchers are looking for.",
      },
      {
        title: "Local search presence",
        body: "We optimise your Google Business Profile, location pages and business details so you appear for nearby searches.",
      },
      {
        title: "Structured data",
        body: "Schema.org markup describes your organisation, services, products and FAQs in a format search engines can read reliably.",
      },
    ],
    benefits: [
      {
        title: "Visitors with real intent",
        body: "Ranking for the searches your customers make brings people who are already looking for what you offer.",
      },
      {
        title: "A faster site for everyone",
        body: "Performance work improves the experience for every visitor, not only for search engines.",
      },
      {
        title: "Compounding value",
        body: "Well-optimised pages can keep attracting visitors long after the work is done, unlike paid ads that stop when spending stops.",
      },
      {
        title: "Reporting you can act on",
        body: "Clear monthly reports connect rankings and traffic to enquiries, so you can see which pages and topics are worth more investment.",
      },
    ],
    useCases: [
      {
        title: "Local service business",
        body: "A physiotherapy practice could improve its Google Business Profile, add a page for each treatment and location, and appear more often when nearby patients search.",
      },
      {
        title: "Website rebuild without losing traffic",
        body: "A company moving to a new website might need redirects mapped, metadata carried over and Search Console monitored so existing rankings are protected.",
      },
      {
        title: "E-commerce category pages",
        body: "An online store could restructure its categories, add product structured data and improve page speed so product listings are easier to find.",
      },
      {
        title: "B2B service pages",
        body: "A software consultancy might rewrite thin service pages around the questions buyers search for, supported by internal links from relevant articles.",
      },
    ],
    stack: [
      "Google Search Console",
      "Google Analytics 4",
      "Google Business Profile",
      "PageSpeed Insights / Lighthouse",
      "Screaming Frog SEO Spider",
      "Schema.org",
      "Next.js",
    ],
    process: [
      { title: "Discovery", body: "We learn about your customers, services and competitors, and review your current traffic, rankings and Search Console data." },
      { title: "Strategy & Planning", body: "We run a full site audit and keyword research, then prioritise fixes and content changes by likely impact and effort." },
      { title: "UI/UX Design", body: "We plan page structure, headings, internal linking and content layouts so pages read well for visitors and are clear to search engines." },
      { title: "Development", body: "We implement technical fixes, performance improvements, structured data and on-page changes directly in your site or CMS." },
      { title: "Testing & Quality Assurance", body: "We validate structured data, test Core Web Vitals, check redirects and confirm pages are crawlable and indexable before release." },
      { title: "Deployment", body: "We publish changes, submit updated sitemaps and monitor Search Console for indexing issues or unexpected drops." },
      { title: "Support & Growth", body: "We track rankings, traffic and enquiries, report monthly in plain language and keep improving the pages that matter most." },
    ],
    relatedProjects: ["syniaa", "nxdigi", "dps-floral-flowers"],
    faqs: [
      {
        q: "Can you guarantee first-page rankings on Google?",
        a: "No, and we would be wary of anyone who does. Search engines decide rankings using many factors outside anyone's control. What we can promise is careful work on the factors that influence visibility and honest reporting on how your site is performing.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "It depends on your site's current state, your competition and how much is changed. Technical fixes can be picked up as soon as pages are recrawled, while content and authority build over a longer period. We set expectations after the initial audit.",
      },
      {
        q: "Do you work on websites you did not build?",
        a: "Yes. We work with sites built on common platforms and frameworks. If we need code access to make technical fixes, we agree the approach with you or your developers first.",
      },
      {
        q: "How is SEO different from GEO?",
        a: "SEO focuses on traditional search results such as Google's list of links and map results. GEO focuses on how AI assistants and AI-generated search answers find and describe your business. The two overlap, and a strong SEO foundation supports both.",
      },
    ],
    related: ["geo", "website-development", "social-media-marketing"],
  },

  // ---------------------------------------------------------------------------
  // 13 — GEO
  // ---------------------------------------------------------------------------
  {
    slug: "geo",
    number: "13",
    category: "growth",
    name: "GEO — Generative Engine Optimization",
    short: "GEO",
    preview: "geo",
    summary:
      "Generative engine optimisation that makes your business easier for AI assistants and AI search answers to understand, describe accurately and reference.",
    seo: {
      title: "GEO Services: Generative Engine Optimisation",
      description:
        "SEO and GEO services that help AI assistants and AI search understand your business, with structured content, entity work and AI visibility audits.",
    },
    hero: {
      eyebrow: "Generative engine optimisation",
      title: "Be understood when customers ask AI for answers",
      italic: "ask AI",
      lede:
        "More people now ask ChatGPT, Gemini or Google's AI answers which provider to choose. GEO is the work of making your business clear, consistent and credible enough for those tools to describe you correctly.",
    },
    problem: {
      heading: "AI tools can only describe what they can find and understand",
      body:
        "AI assistants build their answers from information spread across the web. If your website is vague, your business details are inconsistent or your expertise is not written down anywhere, they may leave you out or describe you incorrectly.",
      pains: [
        "Your business missing from AI answers about your own category",
        "Out-of-date or wrong details appearing in AI summaries",
        "Service pages written for slogans rather than clear answers",
        "No idea how AI tools currently describe your business",
      ],
    },
    overview: [
      "In plain terms, GEO means organising what your business knows and offers so that AI tools can read it, trust it and repeat it accurately. Where SEO asks how to appear in a list of search results, GEO asks what an AI assistant would say if a customer asked it about your service, your area or your industry, and whether your business would be part of that answer.",
      "Our work focuses on things you control: clear answers to the questions customers actually ask, well-structured pages, consistent business information across the web, structured data that defines who you are, and content that shows real expertise. We audit how AI tools currently describe you, make improvements and monitor changes over time. AI systems change often and decide for themselves what to show, so we do not promise citations or placements; we improve the conditions that make accurate mentions more likely.",
    ],
    deliverables: [
      "AI search visibility",
      "AI-friendly content structure",
      "Entity optimisation",
      "Structured knowledge",
      "Citation-focused content",
      "Semantic content optimisation",
      "Conversational search optimisation",
      "AI visibility audits",
      "Content authority development",
      "Visibility monitoring",
    ],
    features: [
      {
        title: "AI visibility audit",
        body: "We ask leading AI assistants the questions your customers would ask and record whether, and how, your business appears.",
      },
      {
        title: "Entity clarity",
        body: "We make sure your organisation, founders, services and locations are described consistently on your site, profiles and directories.",
      },
      {
        title: "Answer-first content",
        body: "Pages are structured with direct answers, clear headings and concise summaries that are easy for both people and AI tools to extract.",
      },
      {
        title: "Structured knowledge",
        body: "Schema.org markup, FAQ sections and well-organised reference pages give machines an unambiguous picture of what you offer.",
      },
      {
        title: "Citable expertise",
        body: "We help you publish specific, original material, such as guides, explanations and comparisons, that gives AI tools a reason to reference you.",
      },
      {
        title: "Ongoing monitoring",
        body: "We repeat visibility checks on a regular schedule and report how descriptions of your business change over time.",
      },
    ],
    benefits: [
      {
        title: "Accurate descriptions",
        body: "Clear, consistent information reduces the chance of AI tools repeating out-of-date or incorrect details about you.",
      },
      {
        title: "Presence in a new search channel",
        body: "You prepare for customers who research through AI assistants, not only through traditional search results.",
      },
      {
        title: "Better content for people too",
        body: "Clear answers and well-structured pages help human visitors find what they need faster.",
      },
      {
        title: "Stronger SEO foundations",
        body: "Much of GEO work, such as structured data and authoritative content, also supports traditional search visibility.",
      },
    ],
    useCases: [
      {
        title: "Specialist consultancy",
        body: "A compliance consultancy could publish clear explainers on the regulations it handles, so AI tools have accurate material to draw on when someone asks who can help.",
      },
      {
        title: "Multi-location business",
        body: "A chain of clinics might fix inconsistent addresses and opening hours across directories so AI answers give patients the right details.",
      },
      {
        title: "Software product comparison",
        body: "A SaaS company could create honest comparison and use-case pages that answer the questions buyers put to AI assistants during research.",
      },
      {
        title: "Rebrand clean-up",
        body: "A business that has changed its name might update profiles, structured data and key pages so AI tools stop describing the old brand.",
      },
    ],
    stack: [
      "Schema.org / JSON-LD",
      "Google Search Console",
      "Google Business Profile",
      "ChatGPT",
      "Google Gemini",
      "Perplexity",
      "Google Analytics 4",
    ],
    process: [
      { title: "Discovery", body: "We list the questions your customers ask AI tools and record how those tools currently answer them about your business and competitors." },
      { title: "Strategy & Planning", body: "We identify gaps in your content, entity information and structured data, and prioritise the changes most likely to improve accuracy and visibility." },
      { title: "UI/UX Design", body: "We plan answer-first page structures, FAQ sections and reference content that read clearly for visitors and AI systems alike." },
      { title: "Development", body: "We implement structured data, restructure key pages, publish new explanatory content and correct business details across profiles." },
      { title: "Testing & Quality Assurance", body: "We validate markup, check content for accuracy and consistency, and confirm pages are accessible to the crawlers AI tools rely on." },
      { title: "Deployment", body: "We publish the changes, request recrawls where possible and set a baseline for future visibility checks." },
      { title: "Support & Growth", body: "We rerun AI visibility checks regularly, report what has changed and keep building content that strengthens your authority." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "What is GEO, in simple terms?",
        a: "GEO, or generative engine optimisation, is about making sure AI assistants such as ChatGPT, Gemini and Google's AI answers can find accurate information about your business and understand what you do. It involves clear content, consistent details and structured information.",
      },
      {
        q: "Can you guarantee that ChatGPT or Google AI will recommend us?",
        a: "No. Nobody can guarantee AI citations, recommendations or rankings, because each AI provider decides what to show and changes its systems often. We improve the factors you control and report honestly on how AI tools describe you over time.",
      },
      {
        q: "Google says GEO is just SEO and warns about GEO services. Why offer it?",
        a: "Because Google is right, and the name still describes a real need. Google's guide to its AI features says the foundations are unchanged: crawlable pages, accurate information and content that adds something unique. It also says you do not need llms.txt files, special markup or rewritten pages, and we do not sell any of those. What we call GEO is that foundational work plus the parts other providers often skip: checking how AI tools currently describe you, correcting inconsistent business facts across the web, and writing content from first-hand experience that AI summaries have a reason to cite.",
      },
      {
        q: "Do I still need SEO if I invest in GEO?",
        a: "Yes. Many AI tools draw on search indexes and well-ranked pages, so strong SEO supports GEO. We usually recommend treating them as one programme with shared foundations.",
      },
      {
        q: "How do you measure GEO progress?",
        a: "We run a consistent set of prompts through major AI assistants at regular intervals and record whether your business appears and how accurately it is described. We combine this with Search Console and analytics data, while being clear that AI answers can vary between sessions.",
      },
    ],
    related: ["seo", "social-media-marketing", "website-development"],
  },

  // ---------------------------------------------------------------------------
  // 14 — Social Media Marketing
  // ---------------------------------------------------------------------------
  {
    slug: "social-media-marketing",
    number: "14",
    category: "growth",
    name: "SMM — Social Media Marketing",
    short: "Social Media",
    preview: "social",
    summary:
      "Social media strategy, content and campaigns planned around your audience and measured against the enquiries they bring in.",
    seo: {
      title: "Social Media Marketing Agency Services",
      description:
        "A social media marketing agency service covering strategy, content calendars, creative design, campaign management and analytics linked to real enquiries.",
    },
    hero: {
      eyebrow: "Social media marketing",
      title: "Social media with a plan behind every post",
      italic: "a plan",
      lede:
        "Posting regularly is not the same as marketing. We plan content around what your audience cares about, produce it consistently and track which posts and campaigns lead to real conversations.",
    },
    problem: {
      heading: "Busy feeds, quiet inboxes",
      body:
        "Many businesses post when they remember, chase whatever is trending and judge success by likes. Without a clear audience, message or measure, social media takes time every week and rarely shows up in sales.",
      pains: [
        "Irregular posting with no content plan",
        "Designs and messages that look different on every channel",
        "Paid campaigns run without clear targeting or tracking",
        "No link between social activity and leads or sales",
      ],
    },
    overview: [
      "Social media marketing works best when it starts with your audience: who they are, which platforms they use and what would make them stop scrolling. From there we set a small number of content themes, a realistic posting rhythm for each channel and the goals each piece of content should support, whether that is awareness, trust or enquiries.",
      "We then plan and produce the content, schedule it in a content calendar you can review and approve, and run paid campaigns where they make sense. Tracking links and platform analytics connect activity to website visits and leads, so monthly reports show what is working and where to adjust, not just follower counts.",
    ],
    deliverables: [
      "Social media strategy",
      "Content planning",
      "Content calendars",
      "Creative design",
      "Social media management",
      "Campaign management",
      "Social media optimisation",
      "Audience research",
      "Competitor analysis",
      "Performance analytics",
      "Lead generation campaigns",
    ],
    features: [
      {
        title: "Audience and competitor research",
        body: "We look at who your buyers are, where they spend time and what competitors publish, to find the gaps you can own.",
      },
      {
        title: "Content calendar",
        body: "A shared monthly calendar sets out every post, caption and visual in advance, ready for your review before anything is published.",
      },
      {
        title: "Consistent creative design",
        body: "Templates and visual guidelines keep posts, carousels and short videos recognisably yours across every platform.",
      },
      {
        title: "Profile optimisation",
        body: "Bios, links, highlights and pinned content are set up so new visitors understand what you do and how to contact you.",
      },
      {
        title: "Paid campaign management",
        body: "We plan, build and adjust ads on Meta and LinkedIn with clear audiences, budgets you set and conversion tracking in place.",
      },
      {
        title: "Lead-focused reporting",
        body: "Reports combine reach and engagement with clicks, form fills and messages, so you can see which content leads to business.",
      },
    ],
    benefits: [
      {
        title: "A steady, recognisable presence",
        body: "Regular, on-brand content keeps you visible to customers between the moments they are ready to buy.",
      },
      {
        title: "Less weekly scramble",
        body: "Content planned and approved in advance frees your team from deciding what to post at the last minute.",
      },
      {
        title: "Spend that is accountable",
        body: "Tracked campaigns show which audiences and messages produce enquiries, so budget can move towards what works.",
      },
      {
        title: "Insight into your audience",
        body: "Comments, messages and engagement patterns reveal what your customers care about, which can shape products and wider marketing.",
      },
    ],
    useCases: [
      {
        title: "Restaurant launch",
        body: "A new restaurant could build anticipation with behind-the-scenes content, a local awareness campaign and an opening-week booking offer tracked through its reservation link.",
      },
      {
        title: "B2B thought leadership",
        body: "A technology consultancy might run a LinkedIn programme of founder posts, short explainers and case-style carousels aimed at decision-makers in its target industries.",
      },
      {
        title: "E-commerce product drops",
        body: "A fashion label could plan content around each collection, with creator-style videos, carousel lookbooks and retargeting ads for people who viewed the products.",
      },
      {
        title: "Lead generation for a training institute",
        body: "An education provider might run Meta lead form campaigns for upcoming courses, with leads sent straight to its CRM for follow-up.",
      },
    ],
    stack: [
      "Meta Business Suite",
      "Meta Ads Manager",
      "LinkedIn Campaign Manager",
      "Canva",
      "Figma",
      "Google Analytics 4",
      "UTM tracking",
    ],
    process: [
      { title: "Discovery", body: "We review your current channels, audience, competitors and goals, and agree what success should look like in enquiries rather than likes." },
      { title: "Strategy & Planning", body: "We set platform priorities, content themes, posting frequency, campaign objectives and the metrics we will report against." },
      { title: "UI/UX Design", body: "We create the visual templates, tone of voice and content formats that make your posts consistent and recognisable." },
      { title: "Development", body: "We produce the monthly content, build ad campaigns, set up tracking links and schedule everything in your content calendar." },
      { title: "Testing & Quality Assurance", body: "We proofread every post, check links and tracking, test ad variations and confirm each item has your approval before it goes live." },
      { title: "Deployment", body: "We publish on schedule, launch campaigns, and monitor comments and messages so nothing important goes unanswered." },
      { title: "Support & Growth", body: "We report monthly on what worked, retire weak formats, double down on strong ones and adjust campaigns as your goals change." },
    ],
    relatedProjects: [],
    faqs: [
      {
        q: "Which social media platforms should my business be on?",
        a: "Only the ones your customers use and you can keep up with properly. For many B2B firms that is LinkedIn; for consumer brands it is often Instagram and Facebook. We recommend a focus during the strategy stage rather than spreading effort thin.",
      },
      {
        q: "Will I get to approve content before it is posted?",
        a: "Yes. Content is prepared in a shared calendar ahead of time, and nothing is published until you have approved it. Urgent or reactive posts follow a quicker approval route we agree with you.",
      },
      {
        q: "Can you guarantee a number of followers or leads?",
        a: "No. Results depend on your market, offer, budget and platform changes we do not control. We set clear goals, track them honestly and adjust the plan based on what the data shows.",
      },
      {
        q: "How much does social media marketing cost?",
        a: "It depends on the number of platforms, how much content you need each month and whether paid campaigns are included. Ad spend is separate and set by you. We quote after understanding your goals and scope.",
      },
    ],
    related: ["seo", "geo", "landing-page-development"],
  },
];

export const aiComparison: {
  name: string;
  slug: string;
  oneLiner: string;
  example: string;
  autonomy: 1 | 2 | 3 | 4;
}[] = [
  {
    name: "Chatbots",
    slug: "chatbot-development",
    oneLiner: "Answers questions in a conversation, using your own content.",
    example:
      "A customer asks on WhatsApp whether you deliver on Sundays, and the chatbot replies from your delivery policy. If they want to change an order, it hands them to your team.",
    autonomy: 1,
  },
  {
    name: "AI Bots",
    slug: "ai-bot-development",
    oneLiner: "Completes one defined task, often in the background, without needing a conversation.",
    example:
      "Every supplier invoice that lands in your accounts inbox is read by a bot, which pulls out the totals and line items and adds them to your accounting system for review.",
    autonomy: 2,
  },
  {
    name: "AI Agents",
    slug: "ai-agent-development",
    oneLiner: "Works towards a goal, choosing and carrying out several steps across your tools.",
    example:
      "When a new lead arrives, an agent checks your CRM, replies with relevant information, follows up if they go quiet and books a call once they are ready, asking you before sending any discount.",
    autonomy: 3,
  },
  {
    name: "Agentic Platforms",
    slug: "agentic-platform-development",
    oneLiner: "Coordinates several specialised agents, shared memory and human approvals across a whole workflow.",
    example:
      "For each tender, one agent extracts the requirements, another drafts answers from past bids, a third checks for gaps, and a manager approves the final response, all tracked in one place.",
    autonomy: 4,
  },
];

export const geoExplainer: {
  title: string;
  paragraphs: string[];
  seoVsGeo: { aspect: string; seo: string; geo: string }[];
} = {
  title: "What is GEO, and why should a business owner care?",
  paragraphs: [
    "Customers increasingly ask AI tools such as ChatGPT, Gemini or Google's AI answers for advice: which accountant to use, what a service usually involves, how two products compare. Instead of a list of links, they get a written answer that may or may not mention your business.",
    "Generative engine optimisation, or GEO, is the work of making your business easy for those tools to understand and describe correctly. That means clear answers on your website, consistent details across the web, structured information that defines what you do, and content that shows genuine expertise.",
    "Google's own guidance is worth knowing before you buy any of this. Google says that optimising for its AI features is simply SEO, that it ignores special AI files such as llms.txt, and that there is no need to rewrite or chop up pages for AI. We agree, which is why our GEO work is ordinary, careful SEO with an extra focus on accuracy, consistent business facts and content that only you could have written.",
    "No one controls what an AI tool says, and anyone promising guaranteed AI mentions is overselling. What you can control is how clear, accurate and credible your information is, which improves your chances of being included and described properly.",
  ],
  seoVsGeo: [
    {
      aspect: "Where people see you",
      seo: "Google and Bing results pages, including map listings",
      geo: "Written answers from AI assistants and AI-generated search summaries",
    },
    {
      aspect: "What success looks like",
      seo: "Ranking for relevant searches and earning clicks to your site",
      geo: "Being mentioned, described accurately and referenced as a source",
    },
    {
      aspect: "What matters most",
      seo: "Technical health, relevant pages, speed and links from other sites",
      geo: "Clear answers, consistent business facts, structured data and demonstrated expertise",
    },
    {
      aspect: "How it is measured",
      seo: "Search Console impressions, rankings, traffic and enquiries",
      geo: "Repeated checks of how AI tools answer key questions, alongside traffic data",
    },
    {
      aspect: "How they relate",
      seo: "Provides the foundation many AI tools draw on",
      geo: "Builds on that foundation to make your information easier to summarise and cite",
    },
  ],
};
