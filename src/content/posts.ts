import type { Post } from "./types";

export const posts: Post[] = [
  {
    slug: "migrating-350k-rows-wordpress-to-supabase",
    seo: {
      title: "Migrating 350,000 Rows From WordPress to Supabase",
      description: "How we moved a live property marketplace from WordPress/WPL to Next.js and Supabase, rebuilding relationships across roughly 350,000 database rows.",
    },
    title: "Migrating 350,000 rows from WordPress to Supabase without losing a listing",
    excerpt:
      "How we moved Orelp's WordPress/WPL real estate database into typed Supabase Postgres, carried every agent's login across, and built a pipeline that could fail halfway without starting again.",
    category: "Engineering Case Studies",
    date: "2026-10-14",
    readingMinutes: 7,
    motif: "migration",
    body: [
      {
        type: "p",
        text: "Orelp is a real estate portal that spent years on WordPress with the WPL property plugin. Over that time it collected roughly 350,000 rows of listings, agents, users and the metadata that tied them together. The brief for the rebuild was simple to say and hard to do: move the portal to Next.js and Supabase, and make sure every listing arrived, every agent kept their listings, and every existing user could still log in.",
      },
      {
        type: "p",
        text: "This is an account of how that migration was approached, what made it tricky, and the practices we would recommend to anyone planning a similar move off a legacy CMS. It is not a story about a clever tool. Most of the work was patient mapping, careful batching and a lot of checking.",
      },
      { type: "h2", text: "Why WordPress data is harder to move than it looks" },
      {
        type: "p",
        text: "From the outside, a property listing looks like a single thing: a title, a price, a location, some photos, an agent. Inside WPL it is not stored that way. A single listing is spread across several tables, with many of its attributes held as key-value rows in meta tables rather than as columns. The bedroom count, the locality and the price type might each be a separate row, linked back to the listing by an ID.",
      },
      {
        type: "p",
        text: "That design is flexible for a plugin that has to serve thousands of different sites, but it was never meant to be read by anything other than WordPress itself. There is no schema document that tells you which meta keys matter, which ones are left over from an old plugin version, and which ones are quietly overwritten by a theme. You have to find out.",
      },
      { type: "h2", text: "Step one: work out what a property actually is" },
      {
        type: "p",
        text: "Before writing a single line of migration code, we mapped the legacy schema. The goal was a plain answer to the question: what is a property in this database? That meant following a listing from its main row through every meta table it touched, listing the keys that carried real information, and deciding where each one should live in the new system.",
      },
      {
        type: "p",
        text: "This stage is easy to rush because it does not feel like progress. It is the most important part of the job. A migration script can only be as good as the mapping behind it, and mistakes here show up much later as missing prices or listings attached to the wrong agent. The output of this step was a mapping document that the rest of the work referred back to.",
      },
      {
        type: "ul",
        items: [
          "Trace a handful of real listings end to end, including old ones and unusual ones, not just the tidy recent examples.",
          "Record every meta key you find, what it seems to mean, and whether it is still in use.",
          "Decide explicitly what you are dropping. Unmapped data should be a choice, not an accident.",
          "Note relationships early: which user owns which listing, which media belongs to which property.",
        ],
      },
      { type: "h2", text: "Designing the destination for the new product" },
      {
        type: "p",
        text: "A common mistake is to recreate the old structure in the new database so that the migration feels like a straight copy. We took the opposite view. The Supabase Postgres schema was designed for the product being built, not the one being replaced. Listings became proper typed tables with real columns, relations between listings, agents and media were expressed as foreign keys, and access rules were planned from the start with row-level security in mind.",
      },
      {
        type: "p",
        text: "This makes the migration itself harder, because every row has to be transformed rather than copied. It makes everything afterwards much easier. The agent dashboard, the listing form and the public search all read from a schema that says what it means, and TypeScript types generated from that schema catch mistakes before they reach users.",
      },
      {
        type: "p",
        text: "Here is a simplified, generic example of the kind of shape the destination took. It is illustrative rather than Orelp's actual schema:",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Illustrative only: a typed listings table with an owner and RLS
create table listings (
  id           bigint generated always as identity primary key,
  legacy_id    bigint unique,            -- source ID, kept for re-runs and audits
  agent_id     uuid not null references auth.users (id),
  title        text not null,
  price        numeric(14, 2),
  bedrooms     smallint,
  city         text,
  status       text not null default 'draft',
  created_at   timestamptz not null default now()
);

alter table listings enable row level security;

create policy "agents manage their own listings"
  on listings for all
  using (auth.uid() = agent_id)
  with check (auth.uid() = agent_id);`,
      },
      {
        type: "p",
        text: "The legacy ID column is worth calling out. Keeping the source identifier on every migrated row costs almost nothing and makes it possible to re-run the migration safely, trace any record back to where it came from, and answer questions from the client about a specific old listing.",
      },
      { type: "h2", text: "A batched, re-runnable pipeline" },
      {
        type: "p",
        text: "The extraction and transformation ran as a Python pipeline that worked in batches. The key property was that it could be re-run. If a batch failed halfway through, because of a malformed row, a network blip or a mapping we had got wrong, fixing the problem and running it again did not mean starting from zero. Batches that had already succeeded were left alone, and the failed batch was picked up where it stopped.",
      },
      {
        type: "p",
        text: "In practice that comes down to making each batch idempotent: running it twice should produce the same result as running it once. Upserting on the legacy ID is the simplest way to get there. A generic sketch looks like this:",
      },
      {
        type: "code",
        lang: "python",
        code: `# Illustrative pattern: idempotent batches keyed on the source ID
BATCH_SIZE = 1000

def migrate_listings(source, target, start_after=0):
    last_id = start_after
    while True:
        rows = source.fetch_listings(after_id=last_id, limit=BATCH_SIZE)
        if not rows:
            break
        records = [transform_listing(r) for r in rows]   # mapping lives here
        target.upsert("listings", records, on_conflict="legacy_id")
        last_id = rows[-1]["id"]
        save_checkpoint("listings", last_id)              # resume point`,
      },
      {
        type: "p",
        text: "Alongside the Python pipeline, TypeScript migration scripts handled the parts that sat closest to the new application, where sharing types with the Next.js codebase was useful. Splitting the work this way let each tool do what it is good at: Python for heavy data shaping, TypeScript for anything that needed to agree exactly with the application's own types.",
      },
      { type: "h2", text: "Carrying users and logins across" },
      {
        type: "p",
        text: "Data is only half of a migration like this. The other half is people. Agents had accounts, those accounts owned listings, and the rebuild would have failed in a very visible way if agents had to sign up again or found their listings orphaned.",
      },
      {
        type: "p",
        text: "WordPress users were lifted into Supabase Auth so that accounts carried across intact. Each migrated listing was then linked to the new auth user that corresponded to its old WordPress owner. Because the mapping between old and new user IDs was recorded, ownership could be checked after the fact rather than assumed.",
      },
      {
        type: "quote",
        text: "A migration is finished when the people who used the old system can carry on with the new one without noticing the move, not when the last row is written.",
      },
      { type: "h2", text: "How to verify a migration you cannot eyeball" },
      {
        type: "p",
        text: "Nobody can read 350,000 rows. Verification has to be systematic. These are the checks we recommend for any migration of this size, whatever the source system:",
      },
      {
        type: "ul",
        items: [
          "Row counts per entity, source against destination, with every difference explained by a deliberate exclusion.",
          "Checksums or hashes over key fields, so you know values arrived unchanged and not just that a row exists.",
          "Relationship checks: every listing has an owner that exists, every media reference points to a real file.",
          "Dry runs into a staging project first, repeated until the counts and checks come back clean.",
          "Spot checks by people who know the data, using real listings they recognise.",
          "Sign-in tests with migrated accounts, including agents who have not logged in for a long time.",
        ],
      },
      {
        type: "p",
        text: "None of these is complicated on its own. The value comes from doing all of them, every time the pipeline runs, and treating an unexplained difference as a blocker rather than a rounding error.",
      },
      { type: "h2", text: "Where Orelp ended up" },
      {
        type: "p",
        text: "The portal now runs on Postgres with typed access, row-level security and a role-based agent dashboard built on Next.js. Agents create listings through a multi-step form that writes directly to the schema it was designed for, rather than to a set of meta tables. Public search reads from the same typed tables. The legacy WordPress structure is no longer something the product has to work around.",
      },
      { type: "h2", text: "If you are planning a similar move" },
      {
        type: "p",
        text: "Moving off WordPress, or any long-lived CMS, is less about the destination technology and more about discipline. A few things we would tell anyone starting out:",
      },
      {
        type: "ul",
        items: [
          "Spend real time on mapping before you write code. It is the cheapest place to find problems.",
          "Design the new schema for the product you want, then write the transformation to fit it.",
          "Keep source IDs on migrated rows and make every batch safe to run twice.",
          "Treat user accounts and ownership as first-class parts of the migration, not an afterthought.",
          "Decide how you will verify the result before you run it, and automate those checks.",
        ],
      },
      {
        type: "p",
        text: "If you are sitting on a WordPress site, a spreadsheet-driven back office or an older database that the business has outgrown, we are happy to look at it with you and talk through what a safe migration would involve.",
      },
    ],
  },
  {
    slug: "chatbot-vs-ai-agent-vs-agentic-platform",
    seo: {
      title: "Chatbot vs AI Agent vs Agentic Platform",
      description: "The difference between a chatbot, an AI bot, an AI agent and an agentic platform, and how to choose the right one for a business task.",
    },
    title: "Chatbot, AI bot, AI agent or agentic platform: which one does your business need?",
    excerpt:
      "A plain guide to the four kinds of conversational and autonomous AI software, what each is good for, where a human should stay in the loop, and what to prepare before you build one.",
    category: "Artificial Intelligence",
    date: "2026-11-11",
    readingMinutes: 6,
    motif: "agents",
    body: [
      {
        type: "p",
        text: "Business owners hear the words chatbot, AI bot, AI agent and agentic platform used as if they mean the same thing. They do not. Each describes a different amount of independence, a different level of risk and a very different build. Picking the wrong one usually means paying for capability you do not need, or launching something that cannot do the job you hoped it would.",
      },
      {
        type: "p",
        text: "This guide sets out the differences in plain terms, gives examples of where each one fits, and explains where human approval belongs. It finishes with a short list of what to prepare before you speak to anyone about building one.",
      },
      { type: "h2", text: "A simple way to tell them apart" },
      {
        type: "p",
        text: "The most useful question is not how clever the software is, but what it is allowed to do on its own. Think of it as a ladder:",
      },
      {
        type: "ul",
        items: [
          "A chatbot answers. It follows a script or a set of rules and responds to what a person asks.",
          "An AI bot understands and responds. It uses a language model to handle questions phrased in many ways, usually grounded in your own content.",
          "An AI agent acts. It can take steps in other systems, such as checking stock, booking a slot or updating a record, to complete a task.",
          "An agentic platform coordinates. It runs several agents and workflows together, with shared data, permissions, monitoring and human review built in.",
        ],
      },
      {
        type: "p",
        text: "Each step up the ladder adds usefulness and adds responsibility. The further up you go, the more thought has to go into what happens when the software is wrong.",
      },
      { type: "h2", text: "Chatbots: predictable and narrow" },
      {
        type: "p",
        text: "A traditional chatbot works from decision trees, buttons and keyword rules. A customer taps 'Track my order', is asked for an order number, and is shown a status. It does not understand language in any deep sense; it matches patterns and follows paths someone designed in advance.",
      },
      {
        type: "p",
        text: "That sounds limited, and it is, but predictability is a real strength. A rules-based chatbot will never invent a refund policy. For high-volume, repetitive questions with a small number of correct answers, such as opening hours, appointment confirmations or order status, it is often the right choice, and it is usually the cheapest to build and run. WhatsApp flows for booking or lead capture are a common example.",
      },
      {
        type: "h3",
        text: "When a chatbot makes sense",
      },
      {
        type: "ul",
        items: [
          "Most questions fall into a handful of known categories.",
          "Answers must be exact and consistent every time.",
          "You want a guided flow, such as booking, qualifying a lead or collecting details.",
        ],
      },
      { type: "h2", text: "AI bots: flexible conversation grounded in your content" },
      {
        type: "p",
        text: "An AI bot uses a large language model, from providers such as OpenAI or Google's Gemini, to understand questions however they are phrased. The good ones are grounded: they search your own documents, product data or help articles and answer from those, rather than from the model's general knowledge. This technique is often called retrieval-augmented generation.",
      },
      {
        type: "p",
        text: "AI bots are well suited to support desks, internal knowledge bases and product questions where customers ask in unpredictable ways. Their weakness is that language models can produce confident answers that are wrong. Grounding, clear instructions, sensible refusal behaviour and a visible route to a human all reduce that risk; none removes it completely.",
      },
      {
        type: "h3",
        text: "When an AI bot makes sense",
      },
      {
        type: "ul",
        items: [
          "Questions are varied and hard to script, but answers exist in your content.",
          "A slightly imperfect answer with a handover option is acceptable.",
          "You want staff to spend less time on questions that are already documented.",
        ],
      },
      { type: "h2", text: "AI agents: software that takes steps" },
      {
        type: "p",
        text: "An AI agent goes beyond conversation. It is given tools, meaning controlled access to systems such as your CRM, calendar, inventory or email, and it decides which tools to use and in what order to complete a goal. Ask it to reschedule a delivery and it might look up the order, check available slots, propose one, and update the booking once confirmed.",
      },
      {
        type: "p",
        text: "This is where the value grows quickly, and so does the need for care. An agent that can write to your systems can also make mistakes in them. Good agent design limits each agent to the smallest set of actions it needs, logs everything it does, and asks for approval before anything that is hard to undo.",
      },
      {
        type: "h3",
        text: "When an AI agent makes sense",
      },
      {
        type: "ul",
        items: [
          "A task involves several steps across systems that a person currently does by hand.",
          "The steps follow a recognisable pattern, even if the inputs vary.",
          "The systems involved have APIs, or can be given them.",
        ],
      },
      { type: "h2", text: "Agentic platforms: many agents, one system" },
      {
        type: "p",
        text: "An agentic platform is the step up from a single agent. It brings several agents and workflows together around shared data, with roles and permissions, a review queue for people, monitoring, and a record of what happened and why. One agent might triage incoming enquiries, another draft quotes, and a third chase unpaid invoices, all visible in one place.",
      },
      {
        type: "p",
        text: "Most businesses do not need to start here. A platform makes sense once you have more than one agent in use, or once several teams need to supervise automated work. Building one too early tends to produce a large system with little real work flowing through it.",
      },
      { type: "h2", text: "Where human approval belongs" },
      {
        type: "p",
        text: "The question is not whether to keep people involved, but where. A useful rule is to match approval to consequence. Reading information and drafting suggestions can usually run unattended. Anything that spends money, makes a commitment to a customer, changes records others rely on, or cannot easily be reversed should pass a person first, at least until there is a long, reviewed track record.",
      },
      {
        type: "ul",
        items: [
          "Unattended: answering from approved content, summarising, searching, drafting.",
          "Approve before sending: customer emails with commitments, quotes, refunds, discounts.",
          "Approve before writing: changes to financial records, contracts, account permissions.",
          "Always visible: a log of what every agent did, and an easy way to switch it off.",
        ],
      },
      {
        type: "quote",
        text: "Automate the work you can check easily. Keep a person on the decisions that are expensive to get wrong.",
      },
      { type: "h2", text: "What to prepare before building one" },
      {
        type: "p",
        text: "The success of any of these projects depends more on preparation than on the choice of model. Before you speak to a developer, it helps to have answers to the following:",
      },
      {
        type: "ul",
        items: [
          "The job: one specific task or set of questions, described in a sentence, with an idea of how often it happens today.",
          "The content: the documents, policies, product data or past conversations the system should rely on, and who keeps them up to date.",
          "The systems: which tools are involved, whether they have APIs, and who can grant access.",
          "The boundaries: what the system must never do, and what should always go to a person.",
          "The handover: how a customer or colleague reaches a human, and how that person sees the context.",
          "The measure: how you will judge whether it is working, such as fewer repeated questions or faster responses.",
          "The owner: someone in the business responsible for reviewing its behaviour once it is live.",
        ],
      },
      {
        type: "p",
        text: "Privacy deserves its own mention. If the system will handle customer data, decide early what may be sent to an external model provider, what must be kept out, and how long conversations are stored.",
      },
      { type: "h2", text: "Start small, then climb" },
      {
        type: "p",
        text: "For most businesses the sensible path is to begin one rung lower than feels exciting. A well-made chatbot or a grounded AI bot that handles one job properly teaches you a great deal about your customers and your data. Once that is working and trusted, giving it tools to act, and later bringing several agents together, is a much smaller and safer step.",
      },
      {
        type: "p",
        text: "If you are unsure which of these fits your situation, describe the task to us and we will tell you honestly which approach we would take, including when a simpler tool or no AI at all would serve you better.",
      },
    ],
  },
  {
    slug: "what-is-generative-engine-optimization",
    seo: {
      title: "What Is Generative Engine Optimisation (GEO)?",
      description: "What generative engine optimisation means, how it differs from SEO, and what a business can realistically do to be understood by AI search.",
    },
    title: "What is generative engine optimisation (GEO), and how is it different from SEO?",
    excerpt:
      "A plain explanation of GEO for business owners: how AI assistants find and describe businesses, how it relates to SEO, and the practical steps that make your business easier to understand and cite.",
    category: "SEO & GEO",
    date: "2026-12-09",
    readingMinutes: 5,
    motif: "geo",
    body: [
      {
        type: "p",
        text: "More people now ask an AI assistant a question instead of typing it into a search box. They ask ChatGPT, Gemini, Perplexity or the AI summaries at the top of search results to recommend a dentist, compare two accounting tools or explain how a service works. The assistant reads from the web, forms an answer and sometimes cites the sources it used.",
      },
      {
        type: "p",
        text: "Generative engine optimisation, usually shortened to GEO, is the practice of making your business and your content easy for those systems to find, understand and describe accurately. This article explains what that involves, how it overlaps with traditional SEO, and what you can sensibly do about it.",
      },
      { type: "h2", text: "GEO in one paragraph" },
      {
        type: "p",
        text: "Search engine optimisation aims to get your pages ranked in a list of results. GEO aims to get your business represented correctly in a generated answer. The audience is slightly different: with SEO you are trying to win a click from a person scanning results; with GEO you are trying to be the source an AI system trusts enough to draw from, and ideally to name and link to.",
      },
      { type: "h2", text: "How GEO relates to SEO" },
      {
        type: "p",
        text: "GEO is not a replacement for SEO, and anyone telling you to abandon SEO in favour of it is getting ahead of the evidence. Many AI assistants use search indexes to find material, so pages that are crawlable, fast, well structured and trusted for search tend to be the same pages AI systems can read. Good SEO is the foundation GEO is built on.",
      },
      {
        type: "p",
        text: "Where they differ is emphasis. SEO has historically focused on keywords, rankings and click-through. GEO puts more weight on clarity: whether a page answers a question directly, whether facts about your business are stated consistently, and whether your content is specific enough to be worth quoting.",
      },
      {
        type: "ul",
        items: [
          "Shared ground: technical health, crawlability, page speed, helpful content, reputable links and mentions.",
          "More important for GEO: concise direct answers, clear statements of who you are and what you do, consistent facts across the web, and original detail.",
          "Different measurement: rankings and clicks are easy to track; mentions inside AI answers are harder to observe and vary from one question to the next.",
        ],
      },
      { type: "h2", text: "How AI assistants decide what to say" },
      {
        type: "p",
        text: "Each assistant works differently, and the companies behind them do not publish full details. In broad terms, though, an assistant answering a question about businesses or services draws on two things: what its model learned during training, and what it retrieves from the web at the moment of the question. For current, specific queries, retrieval matters most.",
      },
      {
        type: "p",
        text: "When an assistant retrieves pages, it is looking for passages that answer the question clearly. A page that buries its main point under three paragraphs of introduction is harder to use than one that states the answer and then explains it. A business whose address, services and name appear differently on its website, its Google Business Profile and its directory listings is harder to describe with confidence.",
      },
      { type: "h2", text: "Practical steps for business owners" },
      {
        type: "p",
        text: "None of the following is exotic. Most of it is good practice that also helps customers and traditional search. The difference is doing it deliberately, with AI systems in mind as readers.",
      },
      { type: "h3", text: "1. Make your entity information unmistakable" },
      {
        type: "p",
        text: "An entity is simply a thing a system can identify: your business, your founder, your products. Make sure your website says plainly who you are, what you do, where you are based and who you serve. An about page with real detail, named people and a clear description of services helps machines and people alike.",
      },
      { type: "h3", text: "2. Answer questions concisely" },
      {
        type: "p",
        text: "For each service, write down the questions customers actually ask and answer them directly, ideally in the first sentence or two, before adding detail. FAQ sections, service pages that open with a clear summary, and articles structured around real questions all make your content easier to lift into an answer.",
      },
      { type: "h3", text: "3. Use structured data" },
      {
        type: "p",
        text: "Structured data is code on your pages, usually in a format called JSON-LD using the Schema.org vocabulary, that labels information explicitly: this is our organisation, this is our address, these are our services, this is a question and its answer. Google says structured data is not required for its AI features and that no special schema exists for them, so treat it as part of normal SEO: it removes guesswork and keeps you eligible for rich results. A minimal example:",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Studio",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/logo.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bengaluru",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/company/example-studio"
  ]
}`,
      },
      { type: "h3", text: "4. Keep your business details consistent everywhere" },
      {
        type: "p",
        text: "Your name, address, phone number, opening hours and description of services should match across your website, Google Business Profile, social profiles, directories and anywhere else you are listed. Inconsistencies make it harder for any system to be sure which version is true, and an assistant that is unsure may leave you out or repeat outdated details.",
      },
      { type: "h3", text: "5. Publish content worth citing" },
      {
        type: "p",
        text: "AI assistants can already produce generic advice on their own. What they cannot produce is your experience: how you actually approach a job, what you have learned from doing it, the specific trade-offs in your field, the details of your process and pricing approach. Original, specific, accurate content gives a system a reason to draw on you rather than on a summary of everyone else.",
      },
      {
        type: "ul",
        items: [
          "Write from experience, with concrete examples rather than general claims.",
          "Put a named author on articles and keep their details accurate.",
          "Date your content and update it when things change.",
          "Avoid padding. Long pages are not better pages.",
        ],
      },
      { type: "h3", text: "6. Look after your reputation off your own site" },
      {
        type: "p",
        text: "Assistants also read reviews, industry directories, news coverage and discussions about you. Genuine reviews, accurate listings on relevant platforms and being mentioned by reputable sources in your field all contribute to the picture an assistant forms. This cannot be manufactured quickly, and attempts to fake it tend to backfire.",
      },
      { type: "h2", text: "An honest note on guarantees" },
      {
        type: "p",
        text: "Nobody can guarantee that an AI assistant will cite your business, recommend it or rank it in any particular way. The systems change frequently, their answers vary with how a question is phrased, and the companies that run them do not offer placements through optimisation work. The same has always been true of search rankings.",
      },
      {
        type: "quote",
        text: "GEO improves the odds that AI systems understand and represent you accurately. It does not buy a place in their answers, and anyone promising that is selling something else.",
      },
      {
        type: "p",
        text: "What you can control is whether your business is easy to understand, consistently described and genuinely useful to read. Those things help with AI assistants, with search engines and, most importantly, with the people who end up on your website.",
      },
      { type: "h2", text: "Where to start" },
      {
        type: "p",
        text: "If you want a practical first step, check three things this week: does your homepage say clearly what you do and where, are your business details identical across your main listings, and do your service pages answer the most common customer questions in their first few lines? Fixing those covers a surprising amount of ground.",
      },
      { type: "h2", text: "What Google says you can skip" },
      {
        type: "p",
        text: "Google published its own guide to optimising for AI features in Search, and it is refreshingly blunt. From Google's perspective, optimising for AI answers is still SEO. Its systems pick sources from the normal search index, so the same foundations apply. The guide also lists things you do not need to do:",
      },
      {
        type: "ul",
        items: [
          "llms.txt files or any other special AI file or markup: Google Search ignores them.",
          "Chopping pages into small chunks for AI: Google can find the relevant part of a normal page.",
          "Rewriting content in an AI-friendly style or chasing every long-tail phrasing: the systems understand synonyms and meaning.",
          "Buying mentions or reviews: inauthentic mentions are treated as spam, not signals.",
          "Special structured data for AI: none exists. Normal Schema.org markup still helps with rich results.",
        ],
      },
      {
        type: "p",
        text: "If a provider pitches you any of the above as a GEO secret, be careful. The work that moves the needle is the unglamorous kind: accurate, consistent facts about your business, pages that answer real questions directly, and content written from experience only you have.",
      },
      {
        type: "p",
        text: "If you would like help reviewing your site with both search and AI assistants in mind, we can audit your content, structured data and listings and give you a prioritised list of changes, with no promises we cannot keep.",
      },
    ],
  },
];
