# Pharma GMP quality system: what we build, why we win, how we price it

Updated 15 Dec 2026. Built from the pharma research runs of 3 Nov and 14 Dec 2026 ([group analysis](../analyses/pharma-manufacturers/README.md), [idea page](../app/_components/idea-detail/ph-gmp.ts)) and FDA's live factory register (downloaded 14 Dec 2026).

Labels used below: **[proven]** = public data or people's own words, with the source; **[our data]** = from our collectors; **[plan]** = our decision or guess, not yet tested with a buyer.

---

## 1. In one paragraph

We build a **ready-to-use quality-records system (eQMS) for small drug, API and supplement factories that sell into the US and EU**. It keeps SOPs and forms under version control so an outdated form can never be used, runs deviations, CAPA and change control, keeps training records tied to each SOP version, and produces an audit pack in one click. It is live in days and priced per factory (not per user), from **$600 a month**. Later it grows into the factory's full quality-and-production system (batch records, equipment, suppliers), the path MasterControl already proved.

**Decision (15 Dec 2026): foreign-first.** We sell to factories under FDA or EU inspection, where prices are already high. Indian factories that export to the US (873 on FDA's register) count as foreign customers: same standards, same price. Indian factories selling only in India are parked for now. Goal per client: ≥ ₹50,000 a month.

**The main obstacle:** factories stick with paper and folders until something forces them to change. So we sell at the moment of pressure (an FDA warning letter, an inspection finding, a new registration, a QA hire) and make switching almost no effort (section 8).

---

## 2. How many factories exist (confirmed counts)

| Market | Count | Source and date |
| --- | --- | --- |
| **FDA-registered drug and API makers** (sell into the US) | **7,197 sites in 80 countries**: USA 3,334 · China 1,056 · India 873 · EU 873 · others 1,061 | [FDA drug establishment register](https://www.fda.gov/drugs/drug-approvals-and-databases/drug-establishments-current-registration-site-decrs), file of 14 Dec 2026, our count **[proven]** |
| …owned by | **5,048 companies; 4,556 (90%) have only one factory** | Same file, our count **[proven]** |
| **India** drug manufacturing units | **~10,500** (6,500–8,500 MSMEs) | Business Standard, 29 Dec 2025 **[proven]** |
| **EU** manufacturing authorisations | **7,292** | DemandRange sum of 27 EudraGMDP searches, 10 Nov 2026 **[proven, third-party]** |
| **China** pharma manufacturers | **~1,300–1,600** | IBISWorld 2025 **[proven, estimate]** |
| **US supplement** firms under 21 CFR 111 | **~15,000** (makers, packers, holders) | FDA paperwork estimate, 2007 **[proven, old estimate]** |
| US cosmetic facilities (not counted yet) | 14,299 | FDA MoCRA summary, undated. Cosmetic GMP rule not final, so not in our market yet |

**Our working market [plan]:** about **23,500 drug and API plants** (India 10,500 + EU 7,292 + US 3,334 + China ~1,300 + other FDA-listed 1,061), or **about 38,500** with US supplement makers. Plants that sell only at home in Brazil, Bangladesh, Pakistan, Indonesia and similar countries are not counted, so this is a floor.

**Who exactly we sell to [plan, from the data]:** single-factory companies with 20–300 staff and a QA team of 2–10 people, selling into the US or EU. FDA's register shows these are the majority (90% of registered companies have one factory).

**First group (decided 16 Dec 2026, see [pharma-first-group.md](pharma-first-group.md)):** small and mid Indian FDA-registered drug and API exporters (~630 factories: 487 single-site makers plus ~145 small groups), priced in USD at $600/month. Then small US drug makers (823 single-site), then US supplement makers. India first because the "stay on paper" problem is beaten with trust, and trust is built in person.

**First targets, in order [plan]:**
1. **Factories that just received an FDA warning letter for manufacturing quality (CGMP).** Drug makers got 27 such letters in 2021, 40 in 2022, 79 in 2024, 106 in 2025 and 118 in 2026; supplement makers 18 since 2025 **[proven: FDA warning-letter list, our count, 15 Dec 2026]**. 242 letters since January 2025 = our first lead list: US 119 (18 supplement makers), India 39, China 37, 22 other countries; **76% cite a rule our first product covers** (records 44%, quality-unit procedures 43%, written procedures 33%, investigations 29%) **[proven: our reading of the letters]**.
2. **Indian factories registered with FDA: 873**, of which 541 are their company's only factory and 559 make APIs; mostly in Telangana (151), Gujarat (163), Maharashtra (100) and Andhra Pradesh (98) **[proven: FDA register, our count]**. Same time zone and language, so they are the fastest route to our first references.
3. **US supplement makers** (~15,000 firms under 21 CFR 111): many small, paper-based and inspected by FDA.
4. **Small US and EU drug and API factories** (3,334 US and 873 EU sites on FDA's register; 7,292 EU authorisations), once we have references.

---

## 3. The problem we solve (evidence in short)

| Problem | Evidence |
| --- | --- |
| Inspectors cite missing or unfollowed procedures more than anything else | Quality-unit procedures (21 CFR 211.22(d)): 243 Form 483 findings in FY2025, the most cited rule; deviation investigations (211.192) next **[proven]** |
| Outdated documents stay in use on paper | "Fired for signing an outdated batch record attachment… QA had to assume data falsification" (Reddit, Feb 2026, 142⬆) **[our data]** |
| Data integrity failures, especially in India | ~60% of FDA warning letters to Indian plants in 2025 cited data integrity **[proven]**; "data integrity" searches +102% in a year **[our data]** |
| India's revised Schedule M applies to all units from 1 Jan 2026 | Only ~26% of MSMEs had upgrade plans before the deadline **[proven]** |
| eQMS is too costly and heavy for small plants, so many stay on paper | "Greenlight Guru is ok but expensive"; "Qualio no quoted me for being too small"; "For start ups and small companies, I highly recommend a paper based QMS" (Reddit 2026); paper, Excel, SharePoint and Drive named 87 times vs 51 for the top eQMS **[our data]** |
| Validation is feared | "Why do we trust calculators in GMP but demand extensive validation of other software?" (94 comments); doubts about "prevalidated" claims **[our data]** |
| Doing it by hand is expensive | A GMP document-control specialist earns $64,000–70,000 a year in the US; Naukri lists 2,174 "QA executive pharma" jobs **[our data]** |

---

## 4. What we build first (the wedge)

Six modules. Each one answers a problem above.

### 4.1 Document control (the heart)

- SOPs, forms, specifications and batch-record templates with versions, review and approval by e-signature.
- **Only the current version can be opened or printed.** When a new version goes live, the old one is withdrawn everywhere at once.
- **Controlled paper copies:** every printed form carries a copy number, the version, a "valid until superseded" stamp and a QR code. Scanning the QR on the floor shows at once if the copy is still current. *(This targets the "outdated attachment" failure directly, and lets plants keep paper on the floor while the control moves to software.)*
- Periodic review reminders (e.g. every 2 years per SOP).
- Bulk import from Word, PDF, SharePoint or shared folders.

### 4.2 Training records

- Training matrix: who must be trained on which SOP.
- When an SOP changes, everyone affected is assigned "read and understood" with e-signature; a person can't be marked qualified until done.
- Simple quizzes for critical SOPs; training records ready for the audit pack.
- **Unlimited floor users** (operators read and sign only), so a plant with 150 operators doesn't pay per head.

### 4.3 Deviations and CAPA

- Log a deviation from a phone or the floor terminal in under 2 minutes.
- Guided investigation (5 Whys, fishbone) with a required root cause before closing, matching what FDA cites under 211.192.
- CAPA with owners, due dates, effectiveness checks and escalation when overdue.

### 4.4 Change control

- Change request → impact check (which SOPs, batch records, training, equipment are affected) → approvals → linked tasks → closure.
- Approving a change automatically opens the document revisions and retraining it needs.

### 4.5 Audit and inspection readiness

- **One-click audit pack:** current SOP list, training status, open deviations and CAPAs, change history, with audit trail.
- **Inspection-readiness score** mapped to the rules FDA cites most (211.22(d), 211.192, 211.100, 211.188) and to Schedule M sections for India. Shows what an inspector would find today.
- Internal audit and supplier audit checklists.

### 4.6 Part 11 / Annex 11 foundations and the validation pack

- Audit trail on every record, e-signatures with meaning (author, reviewer, approver), role-based access, password and session rules, time-stamped records.
- **Validation pack included**: requirements, risk assessment, IQ/OQ test scripts with our executed evidence, traceability matrix and release notes for every update, so the plant only runs a short PQ on its own processes. We show the evidence instead of saying "prevalidated".

### Ready-made content (day one)

- **GMP SOP starter library**: ~60 SOP and form templates for drug, API and supplement (21 CFR 111) plants, plus a **revised Schedule M gap checklist** for India. *(Indian sellers already advertise paid SOP libraries on Meta [our data]; Greenlight Guru users value "how much free [material] they give you" [our data].)*

### What we do NOT build in the first version

LIMS, a full MES, ERP, complaint handling for marketed products, regulatory submissions. These are later modules or integrations.

---

## 5. Our edges over competitors

| # | Edge | Why it matters (evidence) | Who it beats |
| --- | --- | --- | --- |
| 1 | **Published price, monthly, per factory, unlimited floor users** | Qualio is $25,000/year on annual contracts and turned away a small buyer; ZenQMS charges per user; MasterControl, Veeva, QT9 hide prices **[proven/our data]** | Qualio, MasterControl, ZenQMS, Veeva |
| 2 | **Live in days, not months** (templates loaded, import from folders) | "Overwhelmed choosing"; "MedTech companies seem overwhelmed by modern eQMS implementations"; Matrix One sells on "live in 2 to 6 weeks" **[our data]** | MasterControl, Veeva, Matrix One |
| 3 | **Paper-friendly: QR-controlled printed copies** | Many small plants keep paper on purpose; the costly failure is outdated copies on the floor **[our data]**. We control paper instead of banning it | "Paper + SharePoint", every eQMS that assumes fully digital |
| 4 | **Validation evidence included, shown openly** | Buyers distrust "prevalidated" claims; switching is "always painful not to mention the validation effort" **[our data]** | All, especially low-cost tools without validation support |
| 5 | **Built for drug, API and supplement GMP** (21 CFR 211, 111, EU GMP, Schedule M) | The cheap end is aimed at medical devices: Greenlight Guru, Veeva QuickVault, Matrix One **[our data]** | Greenlight Guru, QuickVault, Matrix One, generic ISO tools (Effivity) |
| 6 | **Inspection-readiness score tied to FDA's most-cited rules** | 211.22(d) and 211.192 lead FDA findings **[proven]** | Generic QMS tools |
| 7 | **India-built, FDA-ready**: Hindi screens for floor staff in Indian export plants, Schedule M checklist kept for later, Indian team in the same time zone as Indian export plants | No eQMS ads in India at all; QA staff learn CAPA and data integrity from Hindi videos (376K and 225K views) **[our data]** | AmpleLogic, Caliber (enterprise-only), foreign eQMS |
| 8 | **AI helpers** for drafting deviation reports, root-cause prompts and SOP change impact **[plan]** | Writing investigations is the heaviest QA workload **[our data: YouTube]**; buyers expect cheaper software "in the age of AI" (YouTube comment) | All incumbents |
| 9 | **Easy exit**: export everything (documents, records, audit trail) any time | Lock-in and painful switching are a known fear **[our data]** | All |

**Our one-line pitch [plan]:** *"Audit-ready quality records for small GMP plants, live this week, at a price on our website."*

---

## 6. The bigger product (degree 1) and when to add it

The proven path: MasterControl went from quality software to electronic batch records (2019; 150+ customers by 2023) and bought Qualer for equipment calibration (March 2025) **[proven]**.

| Order | Module | Why next |
| --- | --- | --- |
| 1 | **Electronic batch records (eBMR)**, starting with QR-controlled paper batch records | Batch records are where outdated versions and data integrity failures happen |
| 2 | **Equipment, calibration and logbooks** | Every inspection checks them; MasterControl added this by acquisition |
| 3 | **Supplier qualification** and material release | Supplier audits are already in the audit module |
| 4 | **Lab records (LIMS-lite)** and environmental monitoring | AmpleLogic sells QMS + LIMS + MES together in India |

---

## 7. Pricing, foreign-first [plan]

**Principles:** priced per factory, monthly (annual = 10 months' price), unlimited floor users, price on the website, cancel anytime with full export. Benchmarks: Greenlight Guru from $1,000/month, SimplerQMS ≈$1,458, Qualio ≈$2,083, Intellect from $2,000, Effivity (generic ISO) $217 **[proven]**.

### Plans (USD per factory per month)

| Plan | What's included | Price | In ₹ (at ₹84/$) |
| --- | --- | --- | --- |
| **Docs** | Document control + training records, QR-controlled paper copies, unlimited floor users | **$300** | ₹25,200 |
| **Core** (the wedge, main entry) | Docs + deviations, CAPA, change control, audit pack, readiness score, validation pack | **$600** | **₹50,400** |
| **Plant** (degree 1) | Core + electronic batch records, equipment and calibration, supplier qualification | **$1,500** | ₹1.26 lakh |
| Extra factory (same company) | Any plan | −30% per extra factory | — |
| Setup (optional, one-time) | SOP import, template set-up, validation support | **$1,500** | ₹1.26 lakh |
| **Warning-letter response kit** (optional, one-time) | CAPA plan for every FDA finding, tracking to closure, evidence pack for the response | **$2,500** | ₹2.1 lakh |

**Why these prices:** Core at $600 meets the goal of ≥ ₹50,000 per client, and is 40% below the cheapest published life-science eQMS (Greenlight Guru, $1,000) and 70% below Qualio. One GMP document-control specialist costs a US plant $64,000+ a year; Core is $7,200 a year. Docs at $300 is the answer to "we'll stay on paper": less than a day of a consultant's time per month.

**Indian export factories** (873 on FDA's register) pay the same USD prices: they are judged by FDA's standards. *Parked:* an India-only price list for domestic-only factories (Docs ₹7,500, Core ₹20,000, Plant ₹50,000) for later.

### Price range for the first group: Indian FDA-registered exporters (16 Dec 2026)

**What they would pay elsewhere for the same job** (₹ per factory per month, ₹84/$):

| Option | ₹ / month | Source |
| --- | --- | --- |
| Effivity (Indian, generic ISO QMS, not pharma or Part 11) | ₹2,088 – ₹21,528 | published tiers (TechnologyCounter, undated) |
| GMPPro (Hyderabad, pharma document control and CAPA), ₹25,000 per user per year | 15 QA users ≈ ₹31,000; 25 ≈ ₹52,000; 50 ≈ ₹1.04 lakh | published (Capterra India, undated) |
| KOSA AI (Indian GxP SaaS), from ₹6 lakh | ≈ ₹50,000 if that is per year | published (Capterra India, undated; billing period unclear) |
| Greenlight Guru, from $1,000 | ≈ ₹84,000 | published |
| SimplerQMS starter, $17,500 a year, up to 15 users | ≈ ₹1.22 lakh | published (simplerqms.com/pricing) |
| Global eQMS suites (MasterControl class) | ₹1.25 – 5 lakh (₹15–60 lakh a year) | Indian buyer guide (fastauditsoftware.com, undated) |
| AmpleLogic (Indian, customers Biocon, Cipla, Serum Institute) | not public; G2 users rate cost at the top level; 8-month average setup | G2 / Capterra (undated) |

**What the job costs them in people:**

- A QA manager at an Indian pharma plant earns ₹10–20 lakh a year (≈ ₹83,000 – 1.67 lakh a month) **[confirmed: AmbitionBox, updated Feb 2025]**.
- A QA or document-control executive costs about ₹25,000 – 45,000 a month **[estimate]**.
- FDA inspected Indian facilities 256 times in CY2024, against 499 FDA-approved Indian plants **[confirmed: CareEdge report, 2025]**. An exporter should expect an inspection roughly every two years.
- A 66-40 import alert stops all US shipments from that site.

**The range:**

| | ₹ / month (Core) | Why |
| --- | --- | --- |
| **Ceiling** | **₹1,00,000 – 1,20,000** | Close to SimplerQMS (₹1.22 lakh) and the bottom of the global suites. Above this, the buyer compares us with AmpleLogic and MasterControl, expects an enterprise vendor, and wants a long evaluation. |
| **List price (ask)** | **₹50,000 ($600)** | The same as GMPPro for a 25-person QA team, but ours covers every user in the factory. Less than half of SimplerQMS. Below the monthly cost of one QA manager. Meets the ≥ ₹50,000-per-client goal. |
| **Floor (first 5 design partners only)** | **₹30,000** | Annual prepaid, price locked for 24 months, in exchange for a case study and reference calls. Still above GMPPro for 15 users and every generic ISO tool. |
| **Never below** | **₹25,000** | Below this we look like Effivity (a generic ISO tool), and the ₹50 Cr maths stops working (see below). The Docs-only plan sits here. |

**Why not go low to win India:** the whole group is ~630 factories (873 with the big companies).

| Core price | Revenue if all ~630 buy | Factories needed for ₹50 Cr a year |
| --- | --- | --- |
| ₹50,000 | ₹38 Cr a year | 833 |
| ₹25,000 | ₹19 Cr a year | 1,667, more than India has |

India is where we win references, not where we reach ₹50 Cr. A low Indian price would also become the price US buyers hear about.

**How to quote in India:**

- **Show three plans, every time.** Docs ₹25,000, **Core ₹50,000**, Plant ₹1,25,000. The middle plan is the one most buyers pick.
- **Price per factory, unlimited users.** This is our clearest edge over per-user tools such as GMPPro, where training every floor operator costs more with each user.
- **Annual prepay = 10 months.** Core is then ₹5 lakh a year. GST at 18% is extra; say so upfront.
- **Setup fee:** ₹1,25,000 list. Waive it for annual prepay. Indian buyers resist one-time fees more than monthly ones.
- **Paid pilot:** 3 months for ₹1,50,000, credited to the first year if they continue. A free pilot keeps them on paper.
- **Trigger offer:** the warning-letter or 483 response kit at ₹2,00,000 one-time. It sells by itself after an inspection and leads into Core.

**What to test in the 10 calls:**

1. Quote ₹50,000 and record the reaction.
2. Ask what they pay today for QA software, consultants and mock audits.
3. Ask: "At what monthly price would this be too expensive to consider?" and "At what price would you doubt it is good enough?"

If 3 of 10 accept ₹50,000 or a paid pilot, keep the price. If most name ₹25,000–35,000, take the design-partner floor for the first five and move the main push to US small drug makers at $600.

### Raising the odds they pay ₹50,000 (and what must change below ₹30,000) [plan, 16 Dec 2026]

**Ways to make ₹50,000 easier to say yes to:**

1. **Compare it with money they already spend, not with "software".**
   - One QA or document executive costs ≈ ₹25–45k a month **[estimate]**.
   - A QA manager costs ₹83k–1.67 lakh a month **[confirmed: AmbitionBox]**.
   - Consultants' mock audits and remediation days cost more again.
   - The free readiness report should end with their own numbers: hours spent compiling for an inspection, open CAPAs, overdue training.
2. **Sell an outcome, not a tool: "inspection-ready service".** Core plus a monthly readiness review with our GMP advisor and a remote mock audit each quarter. Indian buyers pay for expert people more easily than for software, and this sits next to the consultant's fee rather than the software budget.
3. **Ramp the price in the contract.** Year 1 ₹30,000, year 2 ₹40,000, year 3 ₹50,000, signed upfront. They start low; we reach list price without a second negotiation.
4. **Land small, then expand.** Start with Docs at ₹20–25k (document control and training only). Add deviations/CAPA, change control and audit pack to reach Core at ₹50k. Later add batch records and equipment (Plant, ₹1.25 lakh).
5. **Sell when a budget is already unlocked.** After a 483, a warning letter, an import alert or a Schedule M notice, money is already being spent on consultants. The response kit (₹2 lakh one-time) leads into Core.
6. **Remind them about GST input credit.** A GST-registered factory claims back the 18% GST, so the real cost is ₹50,000, not ₹59,000.
7. **Make it safe to try.** A 3-month paid pilot credited to year 1, cancel anytime, full export of their data, and data hosted in India.
8. **Peer proof inside the cluster.** One respected factory in Bollaram or Parawada using it is worth more than any feature. Give the first 5 the design-partner deal in exchange for reference calls.
9. **Let consultants resell it.** A consultant who includes the tool in their remediation fee makes the price part of a cost the factory has already accepted.

**If we must go below ₹30,000, three things have to be true:**

| Price per factory per month | Factories needed for ₹50 Cr a year |
| --- | --- |
| ₹50,000 | 833 |
| ₹30,000 | 1,389 |
| ₹25,000 | 1,667 |
| ₹20,000 | 2,083 |

1. **Revenue must come from outside this group.**
   - The 663 Indian exporters can't reach ₹50 Cr at ₹30k, even if every one bought (₹24 Cr a year).
   - Example mix: 400 Indian factories at ₹30k (₹1.2 Cr a month) plus 400 foreign factories at $900 (≈ ₹3.0 Cr a month) ≈ **₹50.6 Cr a year**.
   - So the US push must start by year 2.
   - Domestic Schedule M plants (~10,500 units) become a second Indian pool.
2. **Cost to win and serve each factory must fall.**
   - At ₹25–30k, we can spend at most about 6 months of revenue (₹1.5–1.8 lakh) to win a factory.
   - That means self-serve onboarding with templates; a visit only for clusters, not for every client; and support handled in a shared channel.
3. **Customers must grow into bigger plans.**
   - Factories that land at ₹25–30k must reach ~₹50k within 2–3 years by adding modules.
   - Target: revenue from existing customers grows at least 20% a year (net revenue retention 120%+).
   - If it doesn't, a low price only makes a small business.

**Keep India and US prices separate.** India gets "India plans" on an Indian page in rupees. Foreign buyers see USD prices. That way a low Indian price doesn't become what US buyers expect.

**In the calls:** don't pick one price. Quote ₹50k to the first 5 and offer the ramp (₹30k → ₹50k) to the next 5. Record which one closes.

**Decided (17 Dec 2026):** ask ₹50,000. If they refuse, offer ₹30,000 on a 3-year contract that reaches ₹50,000 in year 3. **Parked, decide later:** grow the price through add-ons instead of a fixed ramp. Factories start at ₹30k and reach ₹50k+ by switching on modules they want (batch records, equipment, the readiness service).

### How the price per customer grows

- **Land** with Core (or Docs for paper-loyal plants); **expand** to Plant as batch records and equipment launch; add factories in groups.
- Early customers keep their price for 24 months; list prices rise as modules are added.
- Expected average revenue per factory **[plan]**: $650 (year 1, mostly Core) → $900 (year 3) → $1,200 (year 5, a third on Plant).

### Path to ₹50 Cr a year [plan]

| Year end | Factories | Avg per factory / month | Monthly revenue | Annual run-rate |
| --- | --- | --- | --- | --- |
| 1 | 30 | $650 | $19,500 = ₹16.4 L | **≈ ₹2 Cr** |
| 2 | 120 | $750 | $90,000 = ₹75.6 L | **≈ ₹9 Cr** |
| 3 | 260 | $900 | $234,000 = ₹1.97 Cr | **≈ ₹24 Cr** |
| 4 | 360 | $1,050 | $378,000 = ₹3.18 Cr | **≈ ₹38 Cr** |
| 5 | 420 | $1,200 | $504,000 = ₹4.23 Cr | **≈ ₹51 Cr** |

- **420 customers in year 5** ≈ 1.8% of ~23,500 drug and API plants, or 1.1% of ~38,500 including US supplement makers.
- Every client pays ≥ ₹50,000 a month from day one (Core), above the goal.
- **Reality check:** Qualio took about 7 years (2014–2021) to pass 250 customers **[proven]**. This table is a target, not a forecast; check it after the first 10 paying customers.

---

## 8. How we get past "we'll stay on paper" [plan, from the data]

1. **Sell at the moment they are forced to change.** Public triggers:
   - **FDA warning letters** (CGMP): 118 to drug makers in 2026 so far, rising every year **[proven]**. Each must answer FDA and show corrective actions.
   - **FDA Form 483s:** a factory has 15 business days to send FDA a credible response, including corrective actions tracked to closure.
   - **New FDA registrations:** a new factory must set up its quality system.
   - **Job ads for QA or document-control staff:** a company hiring someone to do this by hand already has the budget.
2. **Control paper instead of banning it.** QR-controlled printed copies: the floor keeps paper; the failure inspectors punish (outdated copies) goes away.
3. **Zero-effort switch.** "Send us your SOP folder, live in 48 hours." We do the import. Validation evidence comes ready. Monthly billing, cancel anytime, full export.
4. **Give first.** A free inspection-readiness report: upload the SOP list and training records, see what an FDA inspector would flag (mapped to the most-cited rules). A concrete risk breaks inertia.
5. **Consultant partners.** Remediation and audit-prep consultants are in the room after a warning letter; they refer us and earn a revenue share.
6. **Start narrow.** Recent warning-letter recipients and Indian export factories first; US supplement makers next; larger drug and API plants once we have references.
7. **Search, not Meta.** Buyers search "QMS software cost per month", "MasterControl alternative", "best eQMS for small pharma company", "is SharePoint an eQMS"; none of the big vendors advertise on Meta **[our data]**.

**Trust is the hardest part of foreign-first.** A US QA head buying from an unknown Indian start-up will ask for references, Part 11 evidence and data security (hosting region, backups, SOC 2 later). The first 3–5 customers, ideally Indian export factories and recent warning-letter recipients, matter more than the first 50 leads.

---

## 9. Risks and how the product answers them

| Risk | Answer |
| --- | --- |
| Small plants stay on paper on purpose | Sell at trigger moments (section 8); Docs plan at $300; QR-controlled paper so they don't have to drop paper |
| Cheap rivals entering (Matrix One, QuickVault) | Drug/API/supplement focus; India; published price; validation evidence |
| Validation liability | Validation pack with real evidence; clear split of what the plant must still do |
| Long, careful sales | Start with warning-letter recipients and Indian export plants; consultant partners |
| Trust: foreign buyer, unknown Indian vendor | References from first customers; validation evidence; clear data-security page |
| ₹50 Cr pace | Keep the 5-year table as the target; check it against calls and first sales |

---

## 10. What to test before building

10 no-pitch calls with QA heads (Indian export factories first, then recent warning-letter recipients in the US or EU):
1. What do you use today for SOPs, deviations, CAPA and training? What does it cost, including people?
2. When did an outdated document or missing record last cause a finding or a scare?
3. Have you looked at eQMS software? Why did you buy it or not?
4. How much validation work would you accept for new software?
5. Who decides and who signs the cheque: owner, plant head or QA head?
6. Would controlled paper copies with a QR check help, or do you want fully digital?
