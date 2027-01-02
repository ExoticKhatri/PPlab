// The roadmap tab: where the search for our business stands. Source: docs/roadmap.md.
// Steps after the current one are not known yet; add them here as they are discovered.

export type StepStatus = "done" | "current";
export type TaskStatus = "done" | "doing" | "todo";

export interface Step {
  id: string;
  title: string;
  status: StepStatus;
  summary: string;
  points?: string[];
}

export const UPDATED = "2027-01-02";

export const STEPS: Step[] = [
  {
    id: "goal",
    title: "Goal and rules",
    status: "done",
    summary: "₹50 Cr of revenue a year (≈ ₹4.17 Cr a month) from a stable business, built as a SaaS product.",
    points: [
      "High-paying business groups only: a cheap ticket needs a huge share of the market.",
      "Worldwide from the wedge: the first product must already be a job customers in many countries pay for; it cannot be India-only.",
      "Research before building; no money spent until a test justifies it.",
      "Personal data stays out of the repo; no captchas bypassed; every change pushed.",
    ],
  },
  {
    id: "strategy",
    title: "Strategy: a paid-for, worldwide wedge, then degree 1",
    status: "done",
    summary: "Enter with a job customers already pay for, in many countries (degree 2); do it better; expand into the system the business runs on (degree 1); sell both worldwide.",
    points: [
      "Rule 1: the idea must be expandable to ₹50 Cr a year.",
      "Rule 2: the wedge is a job customers already pay for, and products for it exist.",
      "Rule 3: the wedge is not India-exclusive; a job tied to one country's regulator (RERA, RBI, GST) fails.",
    ],
  },
  {
    id: "wedge",
    title: "Pick the industry and the wedge",
    status: "done",
    summary: "Chosen on 15 Dec 2026: a lightweight quality-records system (eQMS) for small drug, API and supplement factories, sold foreign-first from $600 a month per factory, growing into the factory's quality-and-production system. Passes all three rules on public proof.",
    points: [
      "Paid for today: Qualio from $25,000/year, Greenlight Guru from $12,000, SimplerQMS from $17,500; MasterControl and QT9 have 1,200+ customers each.",
      "₹50 Cr: ~420 factories at an average $1,200/month, about 1.8% of ~23,500 drug and API plants (FDA register: 7,197 sites in 80 countries, 90% of companies single-factory).",
      "Degree 1 proven: MasterControl went from QMS to batch records (2019) and equipment (Qualer, 2025).",
      "Worldwide: the same GMP rules apply under FDA, EU, WHO and India; FDA's CGMP warning letters to drug makers rose from 27 (2021) to 118 (2026).",
    ],
  },
  {
    id: "market",
    title: "Know the market: who to sell to, at what price, how to reach them",
    status: "done",
    summary: "Done 17 Dec 2026. First group chosen (663 small Indian FDA-registered drug and API exporters), price set (ask ₹50,000 a month; ₹30,000 on a 3-year ramp as fallback), people and fears mapped, outreach kit and first 50 leads ready. Unfinished tasks (advisor, competitor trials, calls) continue in step 5.",
    points: [
      "Demand is proven: Indian vendors Caliber (~₹83 Cr) and AmpleLogic (~₹55 Cr) already sell this to bigger plants; small plants are under-served because the vendors' sales model doesn't pay at their size.",
      "Open question moved to step 5: will small exporters pay ₹50,000? Answered by selling, not by more research.",
    ],
  },
  {
    id: "build",
    title: "Build and sell together",
    status: "current",
    summary: "From 17 Dec 2026: build version 1 (Docs: document control, controlled paper copies with QR, training, audit trail and e-signatures) in 6 weeks, while selling to QA heads and learning from the people who will use it. Design: docs/pharma-eqms-design.md.",
    points: [
      "Now (2 Jan 2027): demo first. Show QA people a small clickable demo, then build only what they confirm. Checks on 16 Jan, 30 Jan and 13 Feb.",
      "Buyers (QA head, MD) decide which problem we solve first and what they pay; users (QA executives, IPQA, operators) decide how the screens work; regulations decide what must be true.",
      "Target by the time Core (₹50k) is ready, around week 14: 3 factories in a paid pilot and 1 consultant referring.",
    ],
  },
];

export interface Task {
  text: string;
  status: TaskStatus;
  who: "us" | "you" | "both";
}

export interface Workstream {
  id: string;
  title: string;
  why: string;
  tasks: Task[];
}

// Step 5 work: build and sell in parallel. "us" = Claude can do it; "you" = needs a person.
export const BUILD_WORK: Workstream[] = [
  {
    id: "demo-first",
    title: "Start here: demo first (from 2 Jan 2027)",
    why: "Finding a factory with nothing to show is too hard; building everything first may build the wrong thing. A small demo costs days and gives people something to react to.",
    tasks: [
      { text: "By 16 Jan: clickable demo with invented data. SOP changes → QR copies issued → old copy scanned shows SUPERSEDED → missing copy found.", status: "todo", who: "both" },
      { text: "By 16 Jan: talk to 3 QA or IPQA people about how they work, before showing anything.", status: "todo", who: "you" },
      { text: "By 30 Jan: 10 QA people talked to and shown the demo. Check: 6 of 10 describe the lost or outdated copy problem before we mention it.", status: "todo", who: "you" },
      { text: "By 13 Feb: one factory agrees to a small trial: one department, 30 days, beside their paper.", status: "todo", who: "you" },
      { text: "Meanwhile build only what the rules require anyway: login and roles, audit trail, e-signatures, document versions. Pause themes, notifications and error screens.", status: "todo", who: "us" },
      { text: "Fewer than 10 talks by 30 Jan: change the outreach channel; don't go back to building.", status: "todo", who: "both" },
    ],
  },
  {
    id: "design",
    title: "1. Product design",
    why: "Every feature traced to evidence: FDA findings, regulations, what buyers and users told us.",
    tasks: [
      { text: "Design doc: evidence → requirements, roles, Part 11 rules, v1/v2 scope, workflows, screens, tech, validation pack, 6-week plan (docs/pharma-eqms-design.md, 17 Dec).", status: "done", who: "us" },
      { text: "Competitor trials: SimplerQMS, QT9, Scilife; record SOP, training, printing and audit-trail flows into the design doc.", status: "todo", who: "you" },
      { text: "Screen sketches for version 1 (Today, Documents, Sign, Issue copies, Reconcile, QR check, My training).", status: "todo", who: "us" },
    ],
  },
  {
    id: "build-v1",
    title: "2. Build version 1 (Docs, ₹25k): 6 weeks",
    why: "The smallest thing a plant can pay for, with our edge (controlled paper copies) inside.",
    tasks: [
      { text: "Week 1: new repo, login, companies, sites, roles, database audit trail, e-signature service.", status: "todo", who: "us" },
      { text: "Week 2: document control (versions, review, approve, effective, superseded).", status: "todo", who: "us" },
      { text: "Week 3: controlled copies: issue, PDF with QR, public check page, reconciliation.", status: "todo", who: "us" },
      { text: "Week 4: training matrix, auto-assign, read and sign, Hindi floor screens. Demo ready.", status: "todo", who: "us" },
      { text: "Week 5: import, audit pack, export, backups.", status: "todo", who: "us" },
      { text: "Week 6: validation pack v1 from our tests; first design partner onboarded.", status: "todo", who: "both" },
    ],
  },
  {
    id: "users",
    title: "3. Learn from the people who will use it",
    why: "QA executives, IPQA and operators decide whether it gets used; they are not the buyers, so we recruit them separately.",
    tasks: [
      { text: "Recruit a user panel of 8–12 QA executives and IPQA people on LinkedIn (₹500–1,000 voucher per 30-minute session).", status: "todo", who: "you" },
      { text: "3 workflow interviews in week 1 (document cell, IPQA): forms, logbooks, numbering, approvals.", status: "todo", who: "both" },
      { text: "Weekly screen tests on the prototype; operator test on phones in week 5.", status: "todo", who: "both" },
    ],
  },
  {
    id: "buyers",
    title: "4. Sell to the buyers",
    why: "QA heads and MDs decide what is worth paying for and how much; from week 4 the ask is a paid pilot.",
    tasks: [
      { text: "Outreach kit and first 50 leads (done in step 4).", status: "done", who: "us" },
      { text: "LinkedIn profile, own-domain email, 20 invites a day; calls with QA heads.", status: "todo", who: "you" },
      { text: "Show the demo from week 4; offer paid pilots (₹1.5 lakh for 3 months, credited to year 1).", status: "todo", who: "you" },
      { text: "Board phone numbers for the first 50 from Google Maps; 20-question readiness check; contact tracker.", status: "todo", who: "us" },
      { text: "GMP consultants list (partners who refer at the trigger moment).", status: "todo", who: "us" },
    ],
  },
  {
    id: "partners",
    title: "5. Design-partner plants",
    why: "2–3 plants using it daily: users give feedback, the QA head and MD judge value every month.",
    tasks: [
      { text: "Sign 2–3 design partners (₹30k design-partner price, 24-month lock, case study and references).", status: "todo", who: "you" },
      { text: "In-app feedback button, usage per role, monthly readiness report to the MD.", status: "todo", who: "us" },
      { text: "Weekly 30-minute user call; monthly buyer review: is this worth ₹50k?", status: "todo", who: "both" },
    ],
  },
  {
    id: "advisor",
    title: "6. GMP quality advisor",
    why: "An ex-QA head checks compliance, opens doors and makes us credible.",
    tasks: [
      { text: "Find an ex-QA head with FDA inspection experience (Hyderabad ideal); agree a small fee or equity.", status: "todo", who: "you" },
      { text: "Advisor reviews the design doc and the validation pack (week 5).", status: "todo", who: "both" },
    ],
  },
];

// Step 4 work (done), in the order it started. "us" = research Claude can do; "you" = needs a person.
export const MARKET_WORK: Workstream[] = [
  {
    id: "advisor",
    title: "1. Get a GMP quality advisor",
    why: "QA heads trust people who have done the job. An ex-QA head opens doors, checks our understanding and keeps the product right.",
    tasks: [
      { text: "Find an ex-QA head from an Indian factory that exports to the US, ideally with FDA inspection experience (LinkedIn, consultants).", status: "todo", who: "you" },
      { text: "Agree terms: small equity or a monthly fee for a few hours a week.", status: "todo", who: "you" },
    ],
  },
  {
    id: "how-they-work",
    title: "2. How factories' quality teams work today",
    why: "We must know the real workflow (who does what, on paper or in which tool) before we design ours.",
    tasks: [
      { text: "Pains and tools from public data: ads, Reddit, YouTube, Google, Maps, job sites (14 Dec run).", status: "done", who: "us" },
      { text: "What FDA finds: 242 CGMP warning letters since 2025 read; 76% cite a rule our first product covers (records 44%, quality-unit procedures 43%, written procedures 33%, investigations 29%). See analyses/pharma-leads.", status: "done", who: "us" },
      { text: "Map each workflow end to end: document lifecycle, deviation → CAPA, change control, training, batch-record review, inspection prep; roles (QA head, QA executive, IPQA, production, plant head).", status: "todo", who: "us" },
      { text: "Check the maps with the advisor and in the calls; note who decides and who pays.", status: "todo", who: "both" },
    ],
  },
  {
    id: "teardown",
    title: "3. How competitors' products work",
    why: "The product is proven; we learn from what exists and design around what users hate.",
    tasks: [
      { text: "Published prices for 15 vendors.", status: "done", who: "us" },
      { text: "Read help centers, user guides and demo videos of Qualio, SimplerQMS, Greenlight Guru, Scilife, ZenQMS, MasterControl, Matrix One; free templates from OpenRegulatory.", status: "todo", who: "us" },
      { text: "Sign up for free trials (SimplerQMS, Scilife, QT9, Effivity) and book 2–3 vendor demos as a buyer.", status: "todo", who: "you" },
      { text: "Write the teardown: feature table per module, step-by-step document and CAPA flows per product, what users like and hate.", status: "todo", who: "us" },
    ],
  },
  {
    id: "how-they-sell",
    title: "4. How competitors sell",
    why: "Copy the channels that work, avoid the ones that don't.",
    tasks: [
      { text: "Meta: none of the big vendors advertise; Matrix One is the only eQMS ad.", status: "done", who: "us" },
      { text: "Sales model from pricing pages: demo-led, annual contracts, a few free trials.", status: "done", who: "us" },
      { text: "Map their channels: Google search ads and SEO pages, review sites (G2, Capterra), webinars, trade shows, consultant partners, content (templates, YouTube).", status: "todo", who: "us" },
    ],
  },
  {
    id: "people",
    title: "5. Find the people",
    why: "Lists of factories at a trigger moment, and the person to talk to in each.",
    tasks: [
      { text: "First group chosen (16 Dec): small and mid Indian FDA-registered drug and API exporters, ~630 factories at $600/month; US small drug makers next, then US supplement makers. See docs/pharma-first-group.md.", status: "done", who: "us" },
      { text: "873 Indian factories registered with FDA (541 single-factory, 559 make APIs) from FDA's register.", status: "done", who: "us" },
      { text: "242 factories with CGMP warning letters since Jan 2025: US 119 (18 supplement), India 39, China 37, 22 other countries.", status: "done", who: "us" },
      { text: "FDA inspection results (factories found with problems) and new FDA registrations as further trigger lists.", status: "todo", who: "us" },
      { text: "GMP consultants who handle warning-letter responses and audit prep (partner list).", status: "todo", who: "us" },
      { text: "Name the QA head or plant head at the first 50 factories (company sites, LinkedIn).", status: "todo", who: "you" },
    ],
  },
  {
    id: "outreach",
    title: "6. Reach out and learn",
    why: "Only conversations tell us if they will pay; research can't.",
    tasks: [
      { text: "Call script: 6 no-pitch questions (in docs/pharma-eqms-product.md).", status: "done", who: "us" },
      { text: "Free inspection-readiness report as the reason to talk (give first).", status: "todo", who: "us" },
      { text: "Messages for LinkedIn, email, phone and WhatsApp plus the call guide (docs/outreach/messages.md, 17 Dec).", status: "done", who: "us" },
      { text: "Give-first brief: what FDA found at Indian plants 2025–26 (docs/outreach/fda-india-brief.md, 17 Dec).", status: "done", who: "us" },
      { text: "First 50 leads ranked: Hyderabad belt 34 + Vizag 16, all single-site, 47 API makers, 6 with FDA action; named FDA contact for each (private, raw/first-50.csv, 17 Dec).", status: "done", who: "us" },
      { text: "Set up LinkedIn headline, own-domain email (SPF/DKIM), start 20 invites a day.", status: "todo", who: "you" },
      { text: "10 calls: Indian export factories first, then recent warning-letter recipients abroad.", status: "todo", who: "you" },
      { text: "Score the calls against the gate; decide go, change or stop.", status: "todo", who: "both" },
    ],
  },
];

export const DID: string[] = [
  "Researched 12 business groups with the collectors (ads, Play Store, YouTube, Google, Trends, Reddit, Maps, competitor prices).",
  "Ranked 33 ideas on the Ideas tab by ticket, group size, competitors and difficulty.",
  "Added the \"pays alone\" test: does anyone already pay a service or tool for exactly this job? It is 25% of the score.",
  "Deep dives with sourced facts on five ideas (MSME receivables, real estate, exporters, admissions CRM, accreditation).",
  "First outreach test: 25 MSME factories emailed, no replies. Idea dropped on 6 Nov.",
  "Real estate milestone desk chosen to test: the developer pays, the CA is a partner; workflows mapped; leads built from MahaRERA's live data; call guide written. Then found too small for ₹50 Cr (7 Dec).",
  "Small lenders researched (7–9 Dec): 466 RBI penalty notices, all collectors, offer, workflow and tools mapped.",
  "Method changed (12 Dec): the wedge must be a job they already pay for; four gates added to the selection guide.",
  "Rule tightened (14 Dec): the wedge itself must work worldwide. Small lenders parked: its KYC / RBI wedge is India-only.",
  "Pharma GMP chosen (14 Dec): deep dive on a lightweight quality system (eQMS) for small plants: wedge, problem, what they use today, other tools, the 1st-degree product and the revenue math.",
  "Pharma GMP researched in depth (14–15 Dec): second collector run, published competitor prices, factory counts from FDA's register, product document with modules, edges and pricing.",
  "Moved to step 5 (17 Dec): build version 1 and sell in parallel; design doc written; people and fears mapped; outreach kit and first 50 leads ready.",
  "Chose the first group (16 Dec): small and mid Indian FDA-registered drug and API exporters (~630 factories). FDA FY2025 data: 713 drug sites got a 483, and 44% of their citations are on rules our product covers.",
  "Decided (15 Dec): pharma GMP eQMS is the idea; foreign-first at $600/month per factory (≥ ₹50,000 per client); Indian export factories count as foreign.",
];

export interface IdeaStatus {
  idea: string;
  status: "chosen" | "researching" | "testing" | "below target" | "backup" | "crowded" | "parked" | "dropped";
  why: string;
}

export const IDEA_STATUS: IdeaStatus[] = [
  { idea: "Pharma & supplement GMP: lightweight quality system (eQMS) → plant quality-and-manufacturing system", status: "chosen", why: "Chosen 15 Dec 2026, the idea we are working on. Paid for today (Qualio from $25,000/yr, Greenlight Guru from $12,000); ~420 factories at ~$1,200/month reach ₹50 Cr; MasterControl proved the path to batch records and equipment; same GMP rules worldwide. Foreign-first at $600/month. Main risk: factories stay on paper until forced to change" },
  { idea: "Small lenders: RBI-compliance desk → loan system", status: "parked", why: "Parked 14 Dec 2026: the wedge (KYC / RBI compliance) is India-only, so it fails the worldwide rule. Research kept: RBI fined 367 small lenders in 2025–26 (36% for KYC); ₹50 Cr only as their loan system" },
  { idea: "Real estate milestone desk", status: "below target", why: "Hard to make ₹50 Cr from this idea and group: subscription tops out ~₹25–30 Cr; ₹50 Cr needs ~1,800 developers plus home-loan referrals, while the best-funded rival adds ~40 developers a year. Still the best-validated wedge" },
  { idea: "Exporters' compliance desk", status: "backup", why: "Paid for alone (refund consultants, ₹6,999+/month services); new 9-month rule; no public list of who is struggling" },
  { idea: "College admissions CRM", status: "crowded", why: "Colleges pay ₹9.8 lakh/yr to Meritto; needs a sharp angle such as small colleges" },
  { idea: "College accreditation desk", status: "parked", why: "Accreditation is voluntary; 9 competitors" },
  { idea: "MSME receivables (45-day rule)", status: "dropped", why: "No replies to 25 emails; nobody pays for this alone" },
];

export const LESSONS: string[] = [
  "Pain is not the same as payment: test whether someone already pays for exactly this job.",
  "No ads doesn't mean an open market; business software here sells through Google, CAs and word of mouth.",
  "Research can narrow the choice but can't validate it; only conversations and payment can.",
  "Reaching the right person is the bottleneck: sales inboxes ignore us.",
  "Separate the payer, the user and the channel (developer pays, CA uses a seat and refers).",
  "Public lists go stale; deadlines don't. A live date is the best reason to call.",
  "A specific fact about their business beats a pitch.",
  "Check the ₹50 Cr math against market evidence early: an idea can pass every validation test and still be too small for the goal (real estate, Dec 2026).",
  "Enter through a job they already pay for: a proven pain plus an invented service is still a guess (small lenders, Dec 2026). Ask \"what do you pay outsiders for today?\" first.",
  "The wedge itself must work worldwide: compliance tied to one regulator (RBI, RERA, GST) fails even when the later system could travel (small lenders, Dec 2026).",
];

export const LADDER: { rung: string; what: string; proof: string }[] = [
  { rung: "Public evidence", what: "Collectors, deep dives, the pays-alone scan", proof: "People pay for this somewhere" },
  { rung: "Conversations", what: "10 calls opened with a fact about their business", proof: "The pain is real, in their words" },
  { rung: "Give first", what: "A free, specific artefact (one-page diagnosis)", proof: "They engage and reply" },
  { rung: "Concierge", what: "Do the job by hand for 1–3 customers", proof: "They trust us with the work" },
  { rung: "Payment", what: "Paid pilot, deposit or the next job paid", proof: "Validated" },
];

type Check = boolean | "weak";

export const CHOOSER: { idea: string; checks: [Check, Check, Check, Check, Check, Check] }[] = [
  { idea: "Pharma & nutraceutical GMP desk", checks: [true, true, true, true, true, "weak"] },
  { idea: "Freight forwarders: status and charges portal", checks: [true, true, true, true, "weak", "weak"] },
  { idea: "Small lenders: KYC cleanup → loan system", checks: [true, true, true, false, true, "weak"] },
  { idea: "Real estate milestone desk", checks: [true, false, true, false, true, true] },
  { idea: "Exporters' compliance desk", checks: [true, "weak", true, false, "weak", true] },
  { idea: "College admissions CRM", checks: [true, "weak", true, "weak", "weak", "weak"] },
];

// The first four are gates (must pass); the last two make the test fast.
export const CHOOSER_TESTS = ["Paid for today", "₹50 Cr math", "Leads to degree 1", "Wedge works worldwide", "Public trigger", "Deliverable by hand"];
export const GATE_COUNT = 4;

