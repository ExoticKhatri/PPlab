// The roadmap tab: where the search for our business stands. Source: docs/roadmap.md.
// Steps after the current one are not known yet; add them here as they are discovered.

export type StepStatus = "done" | "current";

export interface Step {
  id: string;
  title: string;
  status: StepStatus;
  summary: string;
  points?: string[];
}

export const UPDATED = "2026-12-12";

export const STEPS: Step[] = [
  {
    id: "goal",
    title: "Goal and rules",
    status: "done",
    summary: "₹50 Cr of revenue a year (≈ ₹4.17 Cr a month) from a stable business, built as a SaaS product.",
    points: [
      "High-paying business groups only: a cheap ticket needs a huge share of the market.",
      "Global later: India is the proving ground, but the product we grow into must also sell in other countries.",
      "Research before building; no money spent until a test justifies it.",
      "Personal data stays out of the repo; no captchas bypassed; every change pushed.",
    ],
  },
  {
    id: "strategy",
    title: "Strategy: a paid-for wedge, then degree 1, then global",
    status: "done",
    summary: "Enter with a job the customer already pays someone for today (degree 2), do it better, expand into the system the business runs on (degree 1), then take that system to other countries.",
    points: [
      "Not a problem we found plus a service we invented: start from what they already buy.",
      "Four gates before any test: paid for today, ₹50 Cr math, leads to degree 1, can go global.",
    ],
  },
  {
    id: "wedge",
    title: "Pick the industry and the wedge",
    status: "current",
    summary: "Find the job they already pay for, inside a group big enough for ₹50 Cr and present abroad. Current group: small lenders (NBFCs, co-op banks).",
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
];

export interface IdeaStatus {
  idea: string;
  status: "researching" | "testing" | "below target" | "backup" | "crowded" | "parked" | "dropped";
  why: string;
}

export const IDEA_STATUS: IdeaStatus[] = [
  { idea: "Small lenders: RBI-compliance desk → loan system", status: "researching", why: "RBI fined 367 small lenders in 2025–26 (36% for KYC). Wedge moved to KYC cleanup and upload, which lenders already buy from vendors; ₹50 Cr as their loan system (~420 lenders at ₹1 lakh/month); same lenders exist in Indonesia, Nigeria, Kenya. Risk: NUCFDC's shared platform for co-op banks" },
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
  "Plan for global from the start: compliance wedges rarely travel (each country has its own regulator); the degree-1 product must.",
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
  { idea: "Small lenders: KYC cleanup → loan system", checks: [true, true, true, "weak", true, "weak"] },
  { idea: "Real estate milestone desk", checks: [true, false, true, false, true, true] },
  { idea: "Exporters' compliance desk", checks: [true, "weak", true, "weak", "weak", true] },
  { idea: "College admissions CRM", checks: [true, "weak", true, "weak", "weak", "weak"] },
];

// The first four are gates (must pass); the last two make the test fast.
export const CHOOSER_TESTS = ["Paid for today", "₹50 Cr math", "Leads to degree 1", "Can go global", "Public trigger", "Deliverable by hand"];
export const GATE_COUNT = 4;

export const NEXT: string[] = [
  "Map what small lenders already pay for: core and loan software, CKYC upload vendors, CA compliance packages, auditors, credit bureaus; price and proof for each.",
  "Check NUCFDC's Bank in a Box (which compliance jobs, what price) before calling any co-op bank.",
  "Build the call list: fined small NBFCs first; public contacts only, kept out of git.",
  "10 no-pitch calls: \"What do you pay outsiders for today? Who does your KYC uploads, what goes wrong, what does it cost?\"",
  "Pick the wedge from their answers (KYC cleanup and upload is the lead candidate); do one job by hand, then ask for payment. Decide by 26 Dec 2026.",
  "Global check: confirm the loan-system need in one country abroad (Indonesia's BPRs or Nigeria's microfinance banks).",
];
