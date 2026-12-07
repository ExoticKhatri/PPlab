// Deep dive for "RBI-compliance desk for small lenders, growing into their loan system" (idea id small-lenders).
// Group analysis in progress: analyses/small-lenders (collection started 7 Dec 2026). Updated as collectors finish.

import type { IdeaDetail } from "./details";

export const SMALL_LENDERS: IdeaDetail = {
  status: "Analysis in progress",
  updated: "2026-12-07",
  summary:
    "Small lenders (base-layer NBFCs, urban co-operative banks and credit societies) run on tight teams but face the full weight of RBI rules: KYC uploads to the central registry, credit-bureau reporting, asset classification, returns to RBI. The RBI fines them publicly and often, naming the lender and the exact failure. The wedge is a compliance desk that keeps these filings right and on time from the lender's own loan data; the degree-1 product is the loan management system they run on. Picked on 7 Dec 2026 because it can plausibly reach ₹50 Cr: lenders already pay lakhs a year for software, and one vendor (Nucleus) earns ₹876 Cr selling to lenders.",
  sections: [
    {
      id: "pain",
      title: "1. The problem: RBI fines small lenders for compliance misses",
      lead: "From RBI's own press releases (collected 7 Dec 2026). Counts update when the 2025 + 2026 run finishes.",
      facts: [
        { kind: "our-data", text: "In 2026 so far the RBI issued 169 monetary penalties; 78 were on co-operative banks (median ₹1.15 lakh) and 36 on NBFCs / finance companies (median ₹3.1 lakh).", collected: "2026-12-07", caveat: "First pass; theme counts being re-checked." },
        { kind: "our-data", text: "KYC is the most common named failure: 61 of the 169 penalties cite KYC rules, often failing to upload customer KYC records to the Central KYC Records Registry (CKYCR) on time.", collected: "2026-12-07" },
        { kind: "confirmed", text: "Example: The Nabapalli Co-operative Bank was fined ₹3 lakh for not uploading customers' KYC records to CKYCR within the prescribed time.", source: "RBI press release", url: "https://www.rbi.org.in/commonman/Upload/English/PressRelease/PDFs/PR544EN25062026.pdf", published: "2026-06-25" },
        { kind: "confirmed", text: "Example: Fusion Finance (NBFC) was fined ₹7.5 lakh for non-compliance with RBI directions on KYC and the Internal Ombudsman.", source: "RBI press release", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64015", published: "2026-11-20" },
      ],
    },
    {
      id: "market",
      title: "2. Who they are and how many",
      facts: [
        { kind: "confirmed", text: "At end-March 2025, 92.8% of NBFCs were in the base layer (small), 7.0% middle and 0.2% upper; the 15 upper-layer NBFCs hold 30.2% of sector assets, so small NBFCs are many but each is small.", source: "RBI Report on Trend and Progress of Banking", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=23641", published: "2025-12" },
        { kind: "assumption", text: "About 7,500 NBFCs in all (15 upper-layer NBFCs = 0.2%), of which ~7,000 base-layer, plus urban co-operative banks and credit co-operative societies.", caveat: "Derived, not a published count; co-op bank and credit society counts still to confirm." },
      ],
    },
    {
      id: "spend",
      title: "3. What lenders pay for software today",
      facts: [
        { kind: "confirmed", text: "Nucleus Software (FinnOne lending platform) reported FY26 revenue from operations of ₹876 crore, up 5.3%.", source: "Screener / company results", url: "https://www.screener.in/company/NUCLEUS/consolidated/", published: "2026-05" },
        { kind: "confirmed", text: "Loan management systems for small NBFCs are quoted at ₹30–50 lakh a year by one vendor's guide, and listed at ₹15,000–50,000 per user per month elsewhere; cheap packaged tools also sell for ~₹2 lakh one-time.", source: "Allcloud pricing guide; IndiaMART listings", url: "https://www.allcloud.in/blog/nbfc-software-pricing-india-guide", published: "undated", caveat: "Vendor marketing; real quotes needed." },
      ],
    },
  ],
  competitors: [
    { product: "Nucleus Software (FinnOne)", what: "Lending platform for banks and large NBFCs", price: "Enterprise, not public", source: "nucleussoftware.com", url: "https://www.nucleussoftware.com" },
    { product: "Small-NBFC LMS vendors (Cloudbankin, Finflux, Vexil, CloudNBFC, Allcloud…)", what: "Loan management for small NBFCs", price: "Collecting (competitor-pricing run)", source: "Pending" },
  ],
  product: {
    features: [
      "Compliance calendar per lender: CKYC uploads, credit-bureau submissions, RBI returns, with alerts before each deadline.",
      "Checks on the lender's own loan data: missing KYC uploads, wrong asset classification, bureau-reporting gaps.",
      "Filing packs ready for the compliance officer or CA to submit.",
      "Later: the loan management system itself (origination, servicing, collections), with compliance built in.",
    ],
    pricing: [{ kind: "assumption", text: "₹40,000/month for the compliance desk; ~₹1 lakh/month once it is their loan system. ₹50 Cr needs ~1,040 lenders at ₹40,000 or ~420 at ₹1 lakh." }],
  },
  openQuestions: [
    "Who owns compliance in a small NBFC or co-op bank: a compliance officer, the CEO, or an outside CA?",
    "Which filings fail most often, and why: data quality, staff turnover, or software gaps?",
    "What do they pay today for their loan system and for compliance help?",
    "How strict are RBI's rules for technology vendors serving lenders (outsourcing, data, security)?",
  ],
  nextSteps: [
    { text: "Collect data on all platforms (running, 7 Dec 2026).", done: false },
    { text: "RBI penalty scan for 2025–2026: who is fined, for what, how much (running).", done: false },
    { text: "Confirm counts of NBFCs, urban co-op banks and credit societies.", done: false },
    { text: "Write the group README and the ₹50 Cr check.", done: false },
  ],
};
