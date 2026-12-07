// Deep dive for "RBI-compliance desk for small lenders, growing into their loan system" (idea id small-lenders).
// Group analysis: analyses/small-lenders (collected 7 Dec 2026).

import type { IdeaDetail } from "./details";

export const SMALL_LENDERS: IdeaDetail = {
  status: "Researching",
  updated: "2026-12-07",
  summary:
    "Small lenders (base-layer NBFCs and urban co-operative banks) are fully regulated by the RBI but run on small teams. The RBI fined 367 of them in 2025–26, naming each lender and the breach, and more than a third of those fines were for KYC failures such as late uploads to the central KYC registry. Nobody sells them a focused compliance product. The wedge is a compliance desk that runs these checks and filings from the lender's own data; the degree-1 product is their loan management system. ₹50 Cr looks reachable only as the loan system (~420 lenders at ₹1 lakh/month), far fewer customers than real estate needed.",
  sections: [
    {
      id: "pain",
      title: "1. The problem: RBI fines small lenders for compliance failures",
      lead: "From all 466 RBI monetary-penalty notices of 2025–2026 (collected 7 Dec 2026); themes from the names of the directions each notice says were breached.",
      facts: [
        { kind: "our-data", text: "The RBI issued 466 monetary penalties in 2025–26 (297 in 2025, 169 in 2026 to 7 Dec). 367 hit small lenders: 297 co-operative banks (median ₹1.05 lakh) and 70 NBFCs (median ₹3.10 lakh), ₹13.9 crore in all.", collected: "2026-12-07" },
        { kind: "our-data", text: "KYC is the top failure: 132 of the 367 small-lender penalties (36%) cite KYC directions, often late uploads of customer KYC records to the Central KYC Records Registry (CKYCR). Next: exposure limits 54, capital adequacy / supervisory action 35, deposit rules 32, loans to directors 29, credit-bureau reporting 28.", collected: "2026-12-07", caveat: "98 notices could not be parsed into themes, so these are minimums." },
        { kind: "confirmed", text: "Example: The Nabapalli Co-operative Bank was fined ₹3 lakh for not uploading customers' KYC records to CKYCR within the prescribed time.", source: "RBI press release", url: "https://www.rbi.org.in/commonman/Upload/English/PressRelease/PDFs/PR544EN25062026.pdf", published: "2026-06-25" },
        { kind: "confirmed", text: "Example: Fusion Finance (NBFC) was fined ₹7.5 lakh for non-compliance with RBI directions on KYC and the Internal Ombudsman.", source: "RBI press release", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64015", published: "2026-11-20" },
        { kind: "our-data", text: "Small lenders track RBI rules by hand: \"small ones mostly do it by hand, someone checks the RBI notifications page\" (a reply on r/StartUpIndia to a compliance-tracking question, Oct 2026). Reddit has very little lender-operator talk overall.", collected: "2026-12-07" },
        { kind: "our-data", text: "KYC is changing: Google Trends shows CKYC searches up 125% in 12 months and \"ckyc 2.0\" up 1,000%; people search \"how to upload ckyc\" and \"what is the ckyc upload frequency for banks\".", collected: "2026-12-07" },
      ],
    },
    {
      id: "market",
      title: "2. Who they are and how many",
      facts: [
        { kind: "confirmed", text: "At end-March 2025, 92.8% of NBFCs were in the base layer, 7.0% middle and 0.2% upper; the 15 upper-layer NBFCs hold 30.2% of sector assets.", source: "RBI Report on Trend and Progress of Banking", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=23641", published: "2025-12" },
        { kind: "confirmed", text: "There were 1,457 urban co-operative banks at end-March 2025 (down from 1,926 in 2004 through mergers), with deposits of ₹5.84 lakh crore.", source: "RBI via Business Standard", url: "https://www.business-standard.com/industry/banking/ucbs-decline-to-1457-in-fy25-125122901022_1.html", published: "2025-12-29" },
        { kind: "assumption", text: "About 7,500 NBFCs in all (derived: 15 upper-layer = 0.2%), so the paying target is ~9,000 NBFCs and UCBs. Many base-layer NBFCs are investment companies or inactive, so active lenders are fewer.", caveat: "Derived, not a published count." },
        { kind: "our-data", text: "Co-operative lenders are the least digital: of 210 co-op banks and credit societies on Google Maps in 6 cities, 32% have a website (other lenders 81%), owners reply to 6% of reviews (others 39%), and the average rating is 4.05 (others 4.52).", collected: "2026-12-07" },
        { kind: "our-data", text: "Their customers' top complaint is old systems: \"system / server down / no online banking\" leads 510 low-rated reviews (93), e.g. \"Server problem, lack of knowledge about banking system, slowest working process\" (Jaipur co-op bank) and \"does not provide UPI service nor is there online mobile banking\" (Gujarat co-op bank).", collected: "2026-12-07", caveat: "Reviews come from customers, so they show outages, not compliance pain: KYC appears in only 13 of 510." },
        { kind: "our-data", text: "Credit co-operative societies, nidhis and daily-collection lenders are many more, but they use cheap phone apps: 360 of 1,184 reviews of 14 lender-side Play apps are 3★ or lower, mostly crashes (74) and missing features (34).", collected: "2026-12-07" },
      ],
    },
    {
      id: "spend",
      title: "3. What lenders pay for software today",
      facts: [
        { kind: "confirmed", text: "Nucleus Software (FinnOne lending platform) reported FY26 revenue from operations of ₹876 crore.", source: "Screener / company results", url: "https://www.screener.in/company/NUCLEUS/consolidated/", published: "2026-05" },
        { kind: "confirmed", text: "Loan management systems for small NBFCs (100–500 loans/month) are put at ₹30–50 lakh a year by one vendor's guide; per-user listings run ₹15,000–50,000 per user per month.", source: "Allcloud pricing guide; listings", url: "https://www.allcloud.in/blog/nbfc-software-pricing-india-guide", published: "undated", caveat: "Vendor marketing; real quotes needed." },
        { kind: "confirmed", text: "Credit co-operative society software sells for ₹5,000–80,000, one-time or per year.", source: "IndiaMART, Capterra, G2 listings", url: "https://m.indiamart.com/impcat/cooperative-society-software.html", published: "undated" },
        { kind: "our-data", text: "All 19 lending-software vendors checked, large and small, are demo-led with no public price. On Meta only ~15 advertisers sell to lenders; none sells a focused compliance product (one governance firm pitches \"RBI UCB Directions 2026\" to co-op banks).", collected: "2026-12-07" },
      ],
    },
    {
      id: "fifty-crore",
      title: "4. Can this reach ₹50 Cr a year?",
      facts: [
        { kind: "assumption", text: "Compliance desk: ₹25,000/month to start, ₹40,000 after expansion → 1,667 or 1,042 lenders (18.5% or 11.6% of ~9,000). Likely to stall around ₹10–20 Cr on its own." },
        { kind: "assumption", text: "Loan system with compliance built in (degree 1): ~₹1 lakh/month, inside the ₹30–50 lakh/year band lenders already pay → 417 lenders (4.6%) for ₹50 Cr." },
        { kind: "assumption", text: "Verdict: reachable as the lender's loan system, with the compliance desk as the entry; needs far fewer customers than real estate (~420 vs ~1,800), and the spend is proven. Main risks: lenders switch core systems slowly, data migration, and RBI rules for technology vendors." },
      ],
    },
  ],
  competitors: [
    { product: "Nucleus Software (FinnOne)", what: "Lending platform for banks and large NBFCs", price: "Not public; company revenue ₹876 Cr (FY26)", source: "Company results", url: "https://www.screener.in/company/NUCLEUS/consolidated/" },
    { product: "Perfios, Finflux, Cloudbankin, Allcloud, Vexil, CloudNBFC, Synoriq", what: "Loan management / lending platforms for NBFCs", price: "Not public (demo-led); ~₹30–50 lakh/yr per vendor guide", source: "Vendor sites" },
    { product: "Gtech, Byaj Batta, TechVisione, fastfee, TechMave", what: "Loan / collection software for small NBFCs, microfinance, gold loans", price: "Not public; microfinance software from ₹11,999 (Next Future)", source: "Meta ads" },
    { product: "Credit co-op society software (FINSTA, Websoftex, ECCS…)", what: "Society operations", price: "₹5,000–80,000 one-time or per year", source: "IndiaMART / Capterra / G2", url: "https://m.indiamart.com/impcat/cooperative-society-software.html" },
    { product: "Compliance consultants, CAs, ShieldByte", what: "RBI compliance, returns, vendor governance", price: "Not public", source: "Google; Meta ads" },
  ],
  product: {
    features: [
      "KYC check on the lender's customer records: missing or late CKYCR uploads found and fixed in bulk.",
      "Rule checks on the loan book: exposure limits, loans to directors, asset classification.",
      "Credit-bureau submissions and a compliance calendar with alerts before each RBI deadline.",
      "Filing and audit packs for the compliance officer, the CA and RBI inspections.",
      "Later: the loan management system itself (origination, servicing, collections, field app), with compliance built in.",
    ],
    pricing: [
      { kind: "assumption", text: "Compliance desk ₹25,000/month to start, ₹40,000 after expansion; the loan system ~₹1 lakh/month." },
      { kind: "assumption", text: "For ₹50 Cr/year: 1,667 lenders at ₹25,000, 1,042 at ₹40,000, or 417 at ₹1 lakh." },
    ],
  },
  openQuestions: [
    "Who owns compliance in a small NBFC or co-op bank: a compliance officer, the CEO, or the statutory auditor?",
    "Why do CKYCR uploads fail: data quality, staff, or their core software? Would they hand that data to a third party?",
    "What do they pay today for their core / loan system and for compliance help, and when does their contract renew?",
    "How strict are RBI's rules for technology vendors to lenders (outsourcing, data localisation, audits)?",
    "Co-op banks are fined most; do they buy software themselves or through federations and state software projects?",
  ],
  nextSteps: [
    { text: "Collect data on all platforms (done 7 Dec 2026).", done: true },
    { text: "RBI penalty scan for 2025–2026: who is fined, for what, how much.", done: true },
    { text: "Confirm counts: active lending NBFCs, UCBs (1,457 confirmed), district co-op banks.", done: false },
    { text: "Build a list of the 367 fined small lenders with contacts; offer a free KYC/CKYC health check.", done: false },
    { text: "Talk to 5 compliance officers and 3 statutory auditors of co-op banks and NBFCs.", done: false },
  ],
};
