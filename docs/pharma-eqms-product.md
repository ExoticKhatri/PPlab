# Pharma GMP quality system: what we build, why we win, how we price it

Updated 15 Dec 2026. Built from the pharma research runs of 3 Nov and 14 Dec 2026 ([group analysis](../analyses/pharma-manufacturers/README.md), [idea page](../app/_components/idea-detail/ph-gmp.ts)) and FDA's live factory register (downloaded 14 Dec 2026).

Labels used below: **[proven]** = public data or people's own words, with the source; **[our data]** = from our collectors; **[plan]** = our decision or guess, not yet tested with a buyer.

---

## 1. In one paragraph

We build a **ready-to-use quality-records system (eQMS) for small drug, API and supplement factories**. It keeps SOPs and forms under version control so an outdated form can never be used, runs deviations, CAPA and change control, keeps training records tied to each SOP version, and produces an audit pack in one click. It is live in days, priced per factory (not per user), and sold first to Indian plants (revised Schedule M, export audits) and then to small plants in the US, EU and other countries. Later it grows into the factory's full quality-and-production system (batch records, equipment, suppliers), the path MasterControl already proved.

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

**Who exactly we sell to [plan, from the data]:** single-factory companies with 20–300 staff and a QA team of 2–10 people. FDA's register shows these are the majority (90% of registered companies have one factory).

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
| 7 | **India-ready**: INR pricing with GST invoices, Schedule M checklist, Hindi screens for floor staff | No eQMS ads in India at all; QA staff learn CAPA and data integrity from Hindi videos (376K and 225K views) **[our data]** | AmpleLogic, Caliber (enterprise-only), foreign eQMS |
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

## 7. Pricing, India and worldwide [plan]

**Principles:** priced per factory, monthly (annual = 10 months' price), unlimited floor users, price on the website. Benchmarks: Greenlight Guru from $1,000/month, SimplerQMS ≈$1,458, Qualio ≈$2,083, Intellect from $2,000, Effivity (generic ISO) $217 **[proven]**.

### Plans

| Plan | What's included | Worldwide (USD / factory / month) | India (₹ / factory / month, + GST) |
| --- | --- | --- | --- |
| **Docs** | Document control + training records, controlled paper copies, up to 10 approvers, unlimited floor users | **$350** | **₹7,500** |
| **Core** (the wedge) | Docs + deviations, CAPA, change control, audit pack, readiness score, validation pack, 25 approvers | **$800** | **₹20,000** |
| **Plant** (degree 1) | Core + electronic batch records, equipment and calibration, supplier qualification, unlimited approvers | **$2,000** | **₹50,000** |
| Extra factory (same company) | Any plan | −30% per extra factory | −30% per extra factory |
| Setup (optional, one-time) | SOP import, template set-up, validation support | **$2,000** | **₹40,000** |

**Why these prices:** Core at $800 sits below the cheapest published life-science eQMS (Greenlight Guru $1,000) and far below Qualio; Docs at $350 competes with "paper + SharePoint" and generic ISO tools. One document-control specialist costs a US plant $64,000+ a year; Core is $9,600 a year. In India, ₹20,000/month (₹2.4 lakh a year) is less than one QA executive's salary.

**Indian export plants:** the 873 Indian factories on FDA's register face FDA audits; they are the first buyers for Core and the most likely to move to Plant.

### How the price per customer grows

- **Land** with Docs or Core; **expand** to Plant as eBMR and equipment launch; add factories in groups.
- Early customers keep their price for 24 months; list prices rise as modules are added.
- Expected average revenue per factory **[plan]**: worldwide $800 (year 1) → $1,100 (year 3) → $1,350 (year 5); India ₹20,000 → ₹25,000 → ₹30,000.

### Path to ₹50 Cr a year [plan]

At ₹84 per dollar. "Run-rate" = monthly revenue × 12 at the end of that year.

| Year end | India factories × avg/month | Worldwide factories × avg/month | Monthly revenue | Annual run-rate |
| --- | --- | --- | --- | --- |
| 1 | 25 × ₹20,000 = ₹5.0 L | 5 × $800 = ₹3.4 L | ₹8.4 L | **≈ ₹1 Cr** |
| 2 | 70 × ₹22,000 = ₹15.4 L | 40 × $900 = ₹30.2 L | ₹45.6 L | **≈ ₹5.5 Cr** |
| 3 | 120 × ₹25,000 = ₹30 L | 140 × $1,100 = ₹1.29 Cr | ₹1.59 Cr | **≈ ₹19 Cr** |
| 4 | 150 × ₹28,000 = ₹42 L | 260 × $1,300 = ₹2.84 Cr | ₹3.26 Cr | **≈ ₹39 Cr** |
| 5 | 170 × ₹30,000 = ₹51 L | 330 × $1,350 = ₹3.74 Cr | ₹4.25 Cr | **≈ ₹51 Cr** |

- **500 customers in year 5** = about **2.1% of ~23,500 drug and API plants**, or **1.3% of ~38,500** including US supplement makers.
- **India gives ~12% of revenue** and is the proving ground; **~88% comes from abroad**. India alone can't reach ₹50 Cr: at ₹30,000/month it would need ~1,390 factories (13% of all Indian units).
- **Reality check:** Qualio took about 7 years (2014–2021) to pass 250 customers **[proven]**. Reaching 500 in 5 years needs a faster channel than theirs (consultant partners and search), so treat this table as the target, not a forecast.

---

## 8. How we reach buyers [plan, from the data]

- **Not Meta**: none of the big eQMS vendors advertise there **[our data]**.
- **Google search**: "QMS software cost per month", "MasterControl alternative", "best eQMS for small pharma company", "is SharePoint an eQMS", "21 CFR Part 11 compliant document control" **[our data]**.
- **GMP consultants as partners** (they run Schedule M gap assessments and FDA audit prep; they recommend tools) with a referral share.
- **Public triggers**: FDA Form 483s and warning letters (85 drug-maker letters in 2025), new Schedule M inspections, FDA register (9,895 sites with registrant names).
- **India first**: hubs found on Maps (Baddi, Ahmedabad, Vadodara, Hyderabad, Aurangabad); 83% of plants have a website and 90% list a phone **[our data]**.
- **Communities**: r/MedicalDevices and r/biotech carry the buyer conversations abroad **[our data]**.

---

## 9. Risks and how the product answers them

| Risk | Answer |
| --- | --- |
| Small plants stay on paper on purpose | Docs plan at $350 / ₹7,500; QR-controlled paper so they don't have to drop paper |
| Cheap rivals entering (Matrix One, QuickVault) | Drug/API/supplement focus; India; published price; validation evidence |
| Validation liability | Validation pack with real evidence; clear split of what the plant must still do |
| Long, careful sales | Start with Indian export plants under audit pressure; consultant partners |
| ₹50 Cr pace | Keep the 5-year table as the target; check it against calls and first sales |

---

## 10. What to test before building

10 no-pitch calls with QA heads (India first, then the US or EU):
1. What do you use today for SOPs, deviations, CAPA and training? What does it cost, including people?
2. When did an outdated document or missing record last cause a finding or a scare?
3. Have you looked at eQMS software? Why did you buy it or not?
4. How much validation work would you accept for new software?
5. Who decides and who signs the cheque: owner, plant head or QA head?
6. Would controlled paper copies with a QR check help, or do you want fully digital?
