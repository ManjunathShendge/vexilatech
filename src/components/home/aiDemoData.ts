/** Local, simulated demonstrations. Nothing here touches a real account. */

export type Artifact =
  | { kind: "crm"; name: string; detail: string; score: string }
  | { kind: "calendar"; day: string; slots: string[]; picked: string }
  | { kind: "ticket"; id: string; detail: string }
  | { kind: "order"; id: string; detail: string }
  | { kind: "approval"; detail: string }
  | { kind: "notify"; to: string; detail: string };

export type Step = {
  node: string;
  status: string;
  chat?: { from: "user" | "ai"; text: string };
  artifact?: Artifact;
  human?: boolean;
};

export type Scenario = {
  id: string;
  label: string;
  channel: string;
  nodes: { id: string; label: string; icon: "msg" | "bot" | "db" | "cal" | "user" | "bell" | "box" | "doc" | "check" }[];
  steps: Step[];
};

export const scenarios: Scenario[] = [
  {
    id: "lead",
    label: "Lead Generation",
    channel: "WhatsApp",
    nodes: [
      { id: "in", label: "WhatsApp enquiry", icon: "msg" },
      { id: "kb", label: "Knowledge base", icon: "doc" },
      { id: "qual", label: "Qualify lead", icon: "bot" },
      { id: "crm", label: "Create CRM record", icon: "db" },
      { id: "cal", label: "Check availability", icon: "cal" },
      { id: "team", label: "Notify sales team", icon: "bell" },
    ],
    steps: [
      { node: "in", status: "New message received", chat: { from: "user", text: "Hi, do you install solar panels for offices? We're in Pune." } },
      { node: "kb", status: "Answering from the business knowledge base", chat: { from: "ai", text: "Yes — we handle commercial rooftop installs across Pune. Roughly how large is the roof, and is it owned or leased?" } },
      { node: "qual", status: "Collecting requirements", chat: { from: "user", text: "About 4,000 sq ft, we own the building. Hoping to start next quarter." } },
      { node: "crm", status: "Lead qualified and recorded", artifact: { kind: "crm", name: "Office rooftop — Pune", detail: "4,000 sq ft · owned · next quarter", score: "Hot" } },
      { node: "cal", status: "Offering site-visit slots", chat: { from: "ai", text: "Thanks! Our engineer can visit Thursday at 11:00 or 15:30. Which works?" }, artifact: { kind: "calendar", day: "Thursday", slots: ["11:00", "15:30"], picked: "15:30" } },
      { node: "cal", status: "Meeting scheduled", chat: { from: "user", text: "15:30 is perfect." } },
      { node: "team", status: "Sales team notified", artifact: { kind: "notify", to: "#sales", detail: "Site visit booked · Thu 15:30 · hot lead" } },
    ],
  },
  {
    id: "support",
    label: "Customer Support",
    channel: "Website chat",
    nodes: [
      { id: "in", label: "Support question", icon: "msg" },
      { id: "kb", label: "Search help docs", icon: "doc" },
      { id: "acct", label: "Look up order", icon: "db" },
      { id: "human", label: "Human handover", icon: "user" },
      { id: "ticket", label: "Log ticket", icon: "check" },
    ],
    steps: [
      { node: "in", status: "Message received", chat: { from: "user", text: "My invoice shows the wrong GST number. Can you fix it?" } },
      { node: "kb", status: "Checking billing policy", chat: { from: "ai", text: "I can help with that. Could you share the invoice number?" } },
      { node: "acct", status: "Order found", chat: { from: "user", text: "INV-20418" } },
      { node: "human", status: "Needs a person — invoice edits require approval", human: true, chat: { from: "ai", text: "Found it. Invoice changes need our accounts team, so I'm passing this to a colleague with the details." }, artifact: { kind: "approval", detail: "Correct GST number on INV-20418" } },
      { node: "ticket", status: "Ticket logged with full context", artifact: { kind: "ticket", id: "SUP-1093", detail: "GST correction · assigned to Accounts" } },
    ],
  },
  {
    id: "booking",
    label: "Appointment Booking",
    channel: "WhatsApp",
    nodes: [
      { id: "in", label: "Booking request", icon: "msg" },
      { id: "cal", label: "Check calendar", icon: "cal" },
      { id: "book", label: "Confirm booking", icon: "check" },
      { id: "remind", label: "Schedule reminder", icon: "bell" },
    ],
    steps: [
      { node: "in", status: "Request received", chat: { from: "user", text: "Can I book a dental cleaning this Saturday morning?" } },
      { node: "cal", status: "Reading clinic availability", chat: { from: "ai", text: "Saturday has 9:30 and 11:00 with Dr. Rao. Which would you like?" }, artifact: { kind: "calendar", day: "Saturday", slots: ["09:30", "11:00"], picked: "09:30" } },
      { node: "book", status: "Appointment confirmed", chat: { from: "user", text: "9:30 please." } },
      { node: "remind", status: "Reminder set for Friday evening", chat: { from: "ai", text: "Booked for Saturday 9:30. I'll send a reminder on Friday evening." }, artifact: { kind: "notify", to: "Patient", detail: "Reminder · Fri 18:00" } },
    ],
  },
  {
    id: "ecom",
    label: "E-commerce Support",
    channel: "Instagram DM",
    nodes: [
      { id: "in", label: "Customer DM", icon: "msg" },
      { id: "order", label: "Find order", icon: "box" },
      { id: "kb", label: "Return policy", icon: "doc" },
      { id: "act", label: "Start exchange", icon: "check" },
    ],
    steps: [
      { node: "in", status: "Message received", chat: { from: "user", text: "Ordered a medium shirt but need a large. Order #88214." } },
      { node: "order", status: "Order located", artifact: { kind: "order", id: "#88214", detail: "Linen shirt · M · delivered 2 days ago" } },
      { node: "kb", status: "Exchange is within policy", chat: { from: "ai", text: "No problem — it's within the 14-day window and a large is in stock." } },
      { node: "act", status: "Exchange created, pickup booked", chat: { from: "ai", text: "I've arranged a pickup tomorrow and the large will ship once it's collected." } },
    ],
  },
  {
    id: "internal",
    label: "Internal Automation",
    channel: "Email inbox",
    nodes: [
      { id: "in", label: "Invoice email", icon: "msg" },
      { id: "extract", label: "Extract fields", icon: "bot" },
      { id: "match", label: "Match purchase order", icon: "db" },
      { id: "approve", label: "Manager approval", icon: "user" },
      { id: "post", label: "Post to accounts", icon: "check" },
    ],
    steps: [
      { node: "in", status: "PDF invoice received from supplier" },
      { node: "extract", status: "Supplier, amount and due date extracted", artifact: { kind: "order", id: "HP-22019", detail: "Harbour Paper · $3,412.50 · due 14 Feb" } },
      { node: "match", status: "Matched to PO-1182 — amounts agree" },
      { node: "approve", status: "Waiting for manager sign-off", human: true, artifact: { kind: "approval", detail: "Approve payment of $3,412.50" } },
      { node: "post", status: "Approved and posted to accounting", artifact: { kind: "notify", to: "Finance", detail: "Bill created · payment scheduled" } },
    ],
  },
];
