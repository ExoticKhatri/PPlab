// Deep dive for "Project milestone desk: RERA reports + buyer demand letters" (idea id dev-milestone).
// Research done 5 Nov 2026: web sources below, plus analyses/real-estate-developers (collected 2 Nov 2026).

import type { IdeaDetail } from "./details";

export const DEV_MILESTONE: IdeaDetail = {
  status: "Deep dive in progress",
  updated: "2026-12-07",
  factsAdded: "2026-11-05",
  summary:
    "A small developer runs each project as a chain of milestones: plinth, each slab, brickwork, possession. Each one should trigger three things at once: a demand letter to every buyer on a construction-linked plan, a withdrawal from the 70% RERA account backed by architect, engineer and CA certificates, and the quarterly progress report to RERA. Today these are done separately, in Excel and by a CA, and the regulator is punishing misses: MahaRERA flagged 8,212 projects for skipped quarterly reports in 2026 and suspended 4,812 lapsed projects in 2025. The product records each milestone once and produces the buyer demands, the certificates' inputs and the RERA filing from it.",
  sections: [
    {
      id: "problem",
      added: "2026-12-07",
      title: "1. The problem we believe they will pay to fix",
      lead: "Our hypothesis, to test on calls. The customer is the developer (owner / MD); the CA is a partner, not the buyer.",
      facts: [
        { kind: "assumption", text: "One construction milestone (\"slab 7 done\") has to drive four separate jobs: a demand letter to every buyer on that stage, a document pack for each buyer's home-loan bank, three certificates to withdraw construction money from the 70% RERA account, and the quarterly report to MahaRERA. Different people do them in Word, Excel, Tally and on the MahaCRITI portal, and nothing connects them. So demand letters go out late, money comes in late, and RERA deadlines are missed.", caveat: "The core claim to confirm in conversations." },
        { kind: "confirmed", text: "Missing RERA work is costly: MahaRERA flagged 8,212 projects for the Jan–Mar 2026 quarterly report (₹50,000 penalty, possible abeyance), and a project in abeyance cannot register sales, its RERA account is frozen and marketing is barred.", source: "Outlook Money; 91acres", url: "https://www.outlookmoney.com/invest/maharera-flags-8212-projects-for-missing-qpr-deadline-gives-regulatory-warning", published: "2026-05" },
        { kind: "confirmed", text: "Late or wrong paperwork delays buyers' home-loan money: banks release each instalment only against the developer's demand letter and the architect's stage certificate, and \"delays occur when builders lack stage completion certificates or provide incorrect ones\".", source: "Kotak home loan disbursement guide", url: "https://www.kotak.bank.in/en/stories-in-focus/loans/home-loan/home-loan-disbursement-process-guide.html", published: "undated" },
        { kind: "our-data", text: "Sellers to developers lead with this exact pain: Buildesk's Meta ads say \"Still managing payment collections in Excel?… Manual payment tracking… Delayed demand letters… Customer document chaos\"; StrategicERP: \"Are your projects running on WhatsApp, Excel, and gut feeling?\"", collected: "2026-11-02" },
        { kind: "assumption", text: "Why they would pay: a late demand round delays crores of instalments (₹1 Cr collected a month earlier saves ~₹1 lakh of interest at 12%); one missed QPR costs ₹50,000 plus a possible sales freeze; and they already pay CAs ~₹15,000/month per project and consultants ~₹50,000 per extension for parts of this work.", caveat: "Ask what a late demand round and a missed filing actually cost them." },
      ],
    },
    {
      id: "current-flow",
      added: "2026-12-07",
      title: "2. How they manage it today",
      lead: "From job descriptions, practitioner guides and vendor case studies; the order and owners differ by firm size.",
      facts: [
        { kind: "assumption", text: "Bookings live in an Excel sheet per project: unit, buyer, price, payment plan, what has been paid. In small firms the owner or the accountant keeps it; mid-size firms have a post-sales / CRM executive.", caveat: "Confirm who owns it on calls." },
        { kind: "confirmed", text: "When the site reports a stage done, the post-sales person makes demand letters, sends reminders, chases payments and loan paperwork, issues receipts and keeps MIS of collections and pending dues.", source: "CRM executive job listing", url: "https://app.qureos.com/jobs/crm-executive-real-estate-post-sales-possession-management-1761379507083", published: "2025" },
        { kind: "confirmed", text: "In one documented case, instalments were logged in Tally by accounts while sales couldn't see who was overdue, and demand letters were written by hand in Word, often weeks late.", source: "GoClixy case study (vendor)", url: "https://saas.goclixy.com/blog/real-estate-builder-payment-schedule-management-india", caveat: "Vendor source.", published: "undated" },
        { kind: "confirmed", text: "For each withdrawal from the 70% account, the architect certifies % complete, the engineer the cost incurred and the CA the amount allowed; the bank then releases the money. Each relies on the others' numbers, so one can stall the money.", source: "Patron Accounting; practitioner slides", url: "https://www.patronaccounting.com/blog/rera-70-percent-escrow-rule", published: "undated" },
        { kind: "confirmed", text: "Every quarter (by the 20th of Jan/Apr/Jul/Oct) the developer, usually through the CA, files the QPR on MahaCRITI: construction progress, Forms 1/2/3, flats and parking booked, money received and spent. Yearly, a second CA audits project money (Form 5, ~30 Sep).", source: "Outlook Money; CAclubindia", url: "https://www.caclubindia.com/articles/avoid-penalties-under-rera-quarterly-compliance-guide-52880.asp", published: "2024-12-23" },
        { kind: "our-data", text: "Deadlines (QPR, Form 5, extension before the completion date) are tracked by the CA or not at all: 4,237 projects sit in MahaRERA's lapsed list, and a developer on Reddit asked: \"Didn't file Form 5 RERA for 3 years in a row. What can I do?\"", collected: "2026-11-02" },
      ],
    },
    {
      id: "tools",
      added: "2026-12-07",
      title: "3. The tools they use for this today, and what's wrong with them",
      lead: "No tool links a milestone to both the buyer demands and the RERA filing. Prices are in the competitors table below.",
      facts: [
        { kind: "our-data", text: "Excel and WhatsApp are the default: competitors' ads target builders whose \"sites run on WhatsApp and Excel\" (Sitely) and \"projects running on WhatsApp, Excel, and gut feeling\" (StrategicERP). Nothing is shared, checked or reminded.", collected: "2026-11-02" },
        { kind: "assumption", text: "Tally / Busy hold receipts and GST but don't know units, construction stages or payment plans, so they can't generate demand letters or show who is overdue by stage.", caveat: "To confirm: whether they use a Tally add-on for real estate." },
        { kind: "our-data", text: "Buildesk (post-sales CRM, 10,000+ installs): 32 of 166 Play reviews are 3★ or lower. \"There is a lagging for every click… If you need to make a call from this CRM, you will have to 4 clicks\"; \"Poor understanding of Real Estate business… Excell sheet is better than this\".", published: "2020-10 to 2024-09", collected: "2026-11-02" },
        { kind: "confirmed", text: "Sell.Do (sales + post-sales CRM): rated well, but reviewers cite limited customisation, unreliable calling and telephony, a steep learning curve, slowness and no WhatsApp integration.", source: "Capterra; G2; GetApp reviews", url: "https://www.capterra.com/p/151826/Sell-Do/reviews/", published: "2023 to 2024" },
        { kind: "confirmed", text: "Farvision ERP (Gamut): slow bulk uploads and reports, needs proper training, occasional server downtime; customer service rated 3.0 on Capterra (few reviews).", source: "G2; SelectHub; Capterra", url: "https://www.g2.com/products/farvision-erp/reviews", published: "undated" },
        { kind: "our-data", text: "Leadrat (pre-sales CRM): \"crashed 10 times a day minimum, support is 0, no reports generated, customization not available\" (Aug 2026). Pre-sales CRMs stop at the booking.", published: "2026-08-22", collected: "2026-11-02" },
        { kind: "our-data", text: "Site apps Powerplay and Onsite (1M+ installs each) track materials and labour, not buyers or RERA, and small builders complain about price: \"too expensive for small construction owners… yearly subscription has become monthly\" (👍132); Onsite: \"either pay 35k a year or we delete your data\" (👍46).", published: "2023-11 and 2025-01", collected: "2026-11-02" },
        { kind: "confirmed", text: "ReraDesk files QPRs only (₹29,999 per project per year, beta): no demand letters, collections or buyer side.", source: "reradesk.pages.dev", url: "https://reradesk.pages.dev/pricing", published: "2026" },
        { kind: "assumption", text: "The CA or RERA consultant does the filing but depends on the developer for progress, sales and cost figures; when those arrive late, the filing is late." },
      ],
    },
    {
      id: "stack",
      added: "2026-12-07",
      title: "4. Everything else they use",
      lead: "The developer's wider world: what our product must fit around, connect to or replace later.",
      facts: [
        { kind: "confirmed", text: "Government portals: MahaCRITI for RERA (old portal closed 10 May 2026); the GST portal; the income-tax TDS system, where buyers of ₹50 lakh+ flats file Form 26QB on every instalment and owe the developer a Form 16B; the sub-registrar for registering sale agreements; the municipal / planning authority for the commencement and occupancy certificates.", source: "IndiaLaw (MahaCRITI); Income Tax Dept (194-IA)", url: "https://incometaxindia.gov.in/Tutorials/69.TDS-from-sum-paid-to-buy-an-Immovable-Property.pdf", published: "2026-05-13" },
        { kind: "confirmed", text: "Banks: the project's collection and 70% designated accounts; often a construction-finance lender; and buyers' home-loan lenders, each of which must first approve the project (an APF number, after checking title, approvals and the builder's record) before lending to its buyers.", source: "ICICI; Kotak APF", url: "https://www.icicibank.com/knowledge-hub/blog/what-are-bank-approved-projects", published: "undated" },
        { kind: "our-data", text: "Sales: developers run their own Meta ads (~370 developer advertisers in our sample), hire lead-generation agencies (100+ advertising to them), recruit channel partners (brokers), and use pre-sales CRMs (~20 advertising: Leadrat, Sell.Do, Paramantra and others).", collected: "2026-11-02" },
        { kind: "assumption", text: "Property portals (99acres, MagicBricks, Housing.com) for listings and leads.", caveat: "Not measured in our data; ask on calls." },
        { kind: "our-data", text: "Site: Powerplay or Onsite for materials, labour and site expenses (1M+ installs each), or registers and WhatsApp.", collected: "2026-11-02" },
        { kind: "assumption", text: "Outside professionals on every project: architect, structural / site engineer, the project CA, a separate auditor for Form 5, a lawyer for title and agreements, and often a RERA consultant." },
        { kind: "assumption", text: "What this means for the product: import bookings from Excel and receipts from Tally, send on WhatsApp and email, produce bank-ready packs for each lender, and prepare RERA figures for the CA to file on MahaCRITI, rather than replacing these on day one." },
      ],
    },
    {
      id: "enforcement",
      title: "Enforcement is real and rising",
      facts: [
        { kind: "confirmed", text: "MahaRERA flagged 8,212 projects (2,311 in Pune) for not filing the January–March 2026 quarterly progress report, due 20 April 2026. Developers got 60 days; the penalty is ₹50,000, plus possible suspension, frozen accounts and a ban on advertising and sales.", source: "Punekar News; Outlook Money (May 2026)", url: "https://www.punekarnews.in/maharera-crackdown-2311-pune-projects-among-8212-facing-show-cause-notices/", published: "2026-05" },
        { kind: "confirmed", text: "MahaRERA found 10,773 projects that lapsed without new timelines (Dec 2024). It suspended over 1,950 and froze their accounts in January 2025, and 4,812 by August 2025 (Pune 1,219). Flat sales in those projects are blocked at the registration office.", source: "The Realty Today; Moneylife", url: "https://therealtytoday.com/news/maharera-suspends-4812-housing-projects-freezes-developer-accounts-across-maharashtra", published: "2025-08" },
        { kind: "confirmed", text: "Karnataka RERA requires quarterly updates within 15 days of quarter end; a February 2026 circular set ₹25,000 for each update missed or filed late (Q2 2017-18 to Q4 2024-25), with a penalty-free window to 31 March 2026.", source: "TeamLease RegTech", url: "https://teamleaseregtech.com/updates/article/53406/krera-issued-a-circular-regarding-the-penalty-for-delay-in-quarterly-updates/", published: "2026-02" },
        { kind: "confirmed", text: "MahaRERA has ordered about ₹1,037.86 crore of refunds and compensation for 1,531 buyers since 2017 and recovered about ₹369.45 crore; recovery runs through district collectors and is slow.", source: "Free Press Journal (Oct 2026)", url: "https://www.freepressjournal.in/mumbai/maharera-recovers-369-crore-in-homebuyer-compensation-with-help-of-district-collectorates", published: "2026-10" },
      ],
    },
    {
      id: "rules",
      title: "The money rules the product must follow",
      facts: [
        { kind: "confirmed", text: "RERA section 4(2)(l)(D): 70% of money collected from buyers must sit in a separate project account and be withdrawn only in proportion to completion, certified by an engineer, an architect and a chartered accountant.", source: "RERA Act 2016; summaries", url: "https://open-exam-prep.com/study-guides/in-maharera-agent-coc/project-registration-promoter-duties/promoter-escrow-disclosures", published: "2016 (Act)" },
        { kind: "confirmed", text: "In Maharashtra, every withdrawal from the separate account needs Form 1 (architect), Form 2 (engineer) and Form 3 (CA) submitted to the bank (Circular 39/2021); Form 5 is the CA's annual audit of project money.", source: "WIRC-ICAI; TaxGuru", url: "https://old.wirc-icai.org/images/law-updates/Maha-Rera-Feb-2022.pdf", published: "2022-02" },
        { kind: "confirmed", text: "Tamil Nadu RERA made three accounts mandatory for every project from 1 January 2026: all buyer money goes into a collection account (no cheques, cards or UPI out), swept daily 70% to the separate account and 30% to a transaction account. MahaRERA proposed the same system in 2024.", source: "LiveLaw; Outlook Money; Moneylife", url: "https://www.livelaw.in/amp/consumer-cases/tamil-nadu-rera-mandates-promoters-to-maintain-three-bank-accounts-for-registered-real-estate-projects-517017", caveat: "Whether MahaRERA's version was notified is not confirmed.", published: "2025" },
        { kind: "confirmed", text: "RERA section 13(1): a developer may not take more than 10% of the price before a registered agreement for sale. The MahaRERA model agreement caps cumulative payments by stage (for example 30% after the agreement, 45% at plinth).", source: "Rustomjee buyer guide; exam-prep summary of the model agreement", url: "https://www.rustomjee.com/blog/rera-payment-schedule-rules-how-maharera-protects-your-instalments/", caveat: "Stage percentages from secondary sources; check Annexure A of the Maharashtra RERA Rules.", published: "2026-07-15" },
        { kind: "confirmed", text: "Each demand on an under-construction flat carries GST at 5% (1% for affordable homes up to ₹45 lakh), with no input credit; buyers of property worth ₹50 lakh or more must deduct 1% TDS (section 194-IA) on each instalment.", source: "ClearTax; Razorpay", url: "https://cleartax.in/s/gst-on-flat-purchase", published: "undated" },
        { kind: "confirmed", text: "QPR due dates differ by state and source: MahaRERA's January–March 2026 report was due 20 April; guides quote 7 or 20 days after quarter end for Maharashtra and 15 days for Karnataka.", source: "Outlook Money; ReraOne; TeamLease", url: "https://www.outlookmoney.com/invest/maharera-flags-8212-projects-for-missing-qpr-deadline-gives-regulatory-warning", caveat: "Confirm each state's order before building reminders.", published: "2026-05" },
      ],
    },
    {
      id: "demand",
      title: "What our research found",
      lead: "From the real estate developers analysis (analyses/real-estate-developers, collected 2 Nov 2026: 1,858 Meta ads, 996 Maps reviews, 892 Google suggestions).",
      facts: [
        { kind: "our-data", text: "Maps: in 241 low reviews of developers, 46 are payment or refund disputes, 42 possession delays and 59 \"no response\" (\"asking me to pay development fee of 150/- per sqft… baseless\"; \"full payment 12 years ago, registry still not completed\").", collected: "2026-11-02" },
        { kind: "our-data", text: "Google: ~36 quarterly-compliance suggestions (\"rera quarterly return due date\", \"late fees\", \"penalty\") and 38 demand-letter searches (\"demand letter from builder to customer format\").", collected: "2026-11-02" },
        { kind: "our-data", text: "Meta: Buildesk advertises \"Still managing payment collections in Excel?… Delayed demand letters… Customer document chaos\"; no RERA-compliance software advertiser appeared, only trainers and CAs.", collected: "2026-11-02" },
        { kind: "our-data", text: "YouTube: 357 RERA comments; \"RERA compliance for builders\" has 1.0M views (mostly buyers watching).", collected: "2026-11-02" },
        { kind: "our-data", text: "Maps: 84% of developers have a website and owners reply to 30% of reviews, the most digital group analysed.", collected: "2026-11-02" },
      ],
    },
    {
      id: "market",
      title: "Market size",
      facts: [
        { kind: "confirmed", text: "1.43 lakh projects with 1.11 crore units were registered with RERA from January 2017 to January 2025; the top 10 states hold 1.19 lakh (Maharashtra 48,047, Tamil Nadu 19,987, Gujarat 16,265).", source: "PropEquity, via Square Yards and The Realty Today", url: "https://therealtytoday.com/news/market-insights/119-lakh-projects-97-lakh-units-registered-in-8-years-across-top-10-rera-states-propequity-report/", published: "2025-02" },
        { kind: "confirmed", text: "MahaRERA had 50,162 registered projects by May 2025 and approved over 10,000 in FY 2025-26; new registrations nationally fell 21% between 2022 and 2024.", source: "Rentu; Geosquare; ThePrint", url: "https://theprint.in/economy/rera-project-registrations-drop-21-between-2022-2024-propequity-report/2523060", published: "2025 to 2026" },
        { kind: "confirmed", text: "CREDAI says it represents 13,000+ developers across 230 city chapters in 20 states.", source: "CREDAI", url: "https://credai.org/", published: "undated" },
        { kind: "confirmed", text: "Housing sales in the top 7 cities fell 14% to about 3.96 lakh units in 2025 while unsold stock rose 4% to about 5.77 lakh units, so developers are selling slower and carrying more stock.", source: "Anarock, via Business Today and Outlook Business", url: "https://www.businesstoday.in/real-estate/story/housing-sales-fall-14-in-2025-amid-sky-high-prices-it-layoffs-anarock-research-508242-2025-12-26", published: "2025-12-26" },
        { kind: "assumption", text: "About 50,000 developers with at least one live project; perhaps 20,000–30,000 run construction-linked payment plans (plotted and ready-to-move projects need fewer demands).", caveat: "pplab estimate. Counting distinct promoters with ongoing projects on MahaRERA would give a real number." },
      ],
    },
  ],
  competitors: [
    { product: "ReraDesk", what: "RERA compliance for developers and CAs: QPR filing, CA certification step, 70/30 account alerts, Tally reconciliation. Not a buyer portal; no demand letters", price: "₹2,999 per QPR filing; ₹29,999/project/yr (1–3 projects); ₹44,999/project/yr (4–15); CA bundle ₹2,00,000 for 10 projects/yr; + GST; beta", source: "reradesk.pages.dev (read 5 Nov 2026)", url: "https://reradesk.pages.dev/pricing" },
    { product: "Buildesk", what: "Real estate CRM with post-sales: demand letters, collections, buyer app", price: "≈₹1,000/user/month (annual); also listed ₹11,328–12,000/user/yr", source: "Techjockey listings", url: "https://techjockey.com/detail/buildesk" },
    { product: "StrategicERP", what: "Real estate/construction ERP with customer app (payment tracking, project updates); claims 1,000+ developers", price: "₹4,000/user/month billed yearly; enterprise custom", source: "Published", url: "https://strategicerp.com/pricing.php" },
    { product: "Sell.Do", what: "Real estate CRM with inventory, channel partners and post-sales (Aurum PropTech)", price: "Quote only; per active user, minimum 5 users", source: "sell.do/pricing", url: "https://www.sell.do/pricing" },
    { product: "Farvision (Gamut)", what: "Real estate ERP including sales and collections", price: "From ~₹2,000/user/month hosted (listing)", source: "Listing (pricing page unavailable)" },
    { product: "Leadrat", what: "Pre-sales CRM; 30,000+ realtors claimed; no post-sales or RERA", price: "₹1,499–2,299/user/month billed yearly", source: "Published (Nov 2026 read)", url: "https://leadrat.com/pricing/" },
    { product: "RERA consultants (ReraOne and CA firms)", what: "QPR preparation and filing, Form 1/2/3 checks, extensions", price: "Not public (ReraOne); one Mumbai CA from ₹15,000/month per project", source: "reraone.co.in; Patron Accounting", url: "https://www.patronaccounting.com/construction-and-real-estate-accounting-services/mumbai" },
  ],
  product: {
    features: [
      "Milestone register per project and tower: planned vs actual dates, site photos, and the engineer's sign-off.",
      "On sign-off, demand letters for every buyer on that stage, with GST, 194-IA TDS note, due date, UPI/bank link and WhatsApp reminders.",
      "Collections ledger per buyer: due, received, overdue with interest as per the agreement; feeds the CA's Form 3 and Form 5.",
      "70/30 account tracker (three-account ready for Tamil Nadu): money in, eligible withdrawal by completion %, certificate status.",
      "Quarterly report pack per state with a deadline calendar (Maharashtra and Karnataka first) and a CA login to review and file.",
      "Buyer portal: payments, documents and construction progress, to cut the \"no response\" complaints.",
    ],
    pricing: [
      { kind: "assumption", text: "₹15,000/month for up to 2 active projects, then ~₹5,000 per extra project; ₹30,000/month after expansion (channel-partner payouts, CRM sync, site capture)." },
      { kind: "assumption", text: "Price check: ReraDesk charges ₹29,999 per project per year (≈₹2,500/month) for RERA alone, and Buildesk ≈₹1,000/user/month for post-sales. Our price only holds if the demand-letter and collections side clearly earns it; RERA alone is worth ~₹2,500–4,000 per project per month." },
      { kind: "assumption", text: "For ₹50 Cr/year: 2,778 developers at ₹15,000 (5.6% of ~50,000) or 1,389 at ₹30,000 (2.8%)." },
      { kind: "assumption", text: "Value check: bringing ₹1 Cr of due instalments in one month earlier saves about ₹1 lakh of interest at 12%; one missed MahaRERA QPR costs ₹50,000 plus a possible sales freeze." },
    ],
  },
  openQuestions: [
    "Who in a small developer's office owns collections and RERA: the owner, an accountant, or the CA? Who signs the cheque for software?",
    "Do developers want the CA inside the tool (selling through CAs), or will CAs see it as a threat?",
    "How much of a project's QPR can be filled automatically, given each state's portal and form?",
    "Is ReraDesk's ₹2,500/project/month the ceiling for RERA software, and does bundling demands and a buyer portal justify ₹15,000?",
    "How many developers use construction-linked plans vs down-payment or plotted sales?",
    "With sales down 14% in 2025, are developers cutting software spend or chasing collections harder?",
  ],
  nextSteps: [
    { text: "Research rules, enforcement, competitors and market size (this page).", done: true },
    { text: "Read MahaRERA's QPR order, Circular 39/2021 and the model agreement's payment annexure directly.", done: false },
    { text: "Count distinct promoters with ongoing projects on MahaRERA (the real market size and a prospect list).", done: false },
    { text: "Pull the 8,212 non-compliant projects list and contact 50 developers from it, as for MSME receivables.", done: false },
    { text: "Try ReraDesk's beta and get a Buildesk demo to see what each covers.", done: false },
    { text: "Interview 5 developers and 3 RERA CAs on demand letters, Form 1/2/3 and QPR effort.", done: false },
  ],
};
