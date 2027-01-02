# Idea selection guide

How to go from a researched customer group to the one product worth building, for a specific target: **₹50 Cr in revenue per year, reached as fast as possible, from a product that can later sell outside India.**

**The method in one line:** enter with a job the customer **already pays for today, in many countries** (degree 2), do it better, grow into the system they run on (degree 1), and sell both worldwide.

This is the central reference for idea selection in pplab. Group research lives in `analyses/<group>/`. This guide explains how to turn that research into a decision, and records what the research has shown so far.

## Contents

1. [The target](#1-the-target)
2. [Product degrees](#2-product-degrees)
3. [Three ways to enter a market](#3-three-ways-to-enter-a-market)
4. [Selection rules](#4-selection-rules)
5. [Scoring a candidate idea](#5-scoring-a-candidate-idea)
6. [Reading the research signals](#6-reading-the-research-signals)
7. [Process: from group to decision](#7-process-from-group-to-decision)
8. [Current candidates](#8-current-candidates)
9. [Change log](#9-change-log)

---

## 1. The target

**Goal: ₹50 Cr of revenue per year** from recurring software subscriptions.

| | India | Global equivalent (≈ ₹84 / $) |
| --- | --- | --- |
| Revenue per year | **₹50 Cr** | ≈ $6M |
| Revenue per month | **≈ ₹4.17 Cr** | ≈ $500K |
| Revenue per day | ≈ ₹13.7 lakh | ≈ $16.4K |

### Customers needed at each price

`customers needed = ₹50 Cr ÷ (monthly price × 12)`

| Price per customer / month | Customers needed | Share of a group of 1 lakh businesses | Share of a group of 3 lakh businesses |
| --- | --- | --- | --- |
| ₹1,000 | 41,667 | 41.7% | 13.9% |
| ₹2,000 | 20,834 | 20.8% | 6.9% |
| ₹4,000 | 10,417 | 10.4% | 3.5% |
| ₹5,000 | 8,334 | 8.3% | 2.8% |
| ₹8,000 | 5,209 | 5.2% | 1.7% |
| ₹10,000 | 4,167 | 4.2% | 1.4% |
| ₹15,000 | 2,778 | 2.8% | 0.9% |
| ₹25,000 | 1,667 | 1.7% | 0.6% |
| ₹50,000 | 834 | 0.8% | 0.3% |
| ₹1,00,000 | 417 | 0.4% | 0.1% |

Global (B2B, per customer per month): $50 → 10,000 customers · $100 → 5,000 · $300 → 1,667 · $500 → 1,000 · $1,000 → 500.

### What the numbers mean

- **At small-business prices (₹2,000–8,000/month), the target needs 5,000–21,000 paying customers.** That only works in a large group (several lakh businesses), with a share of the group under ~5%.
- **A share above ~10% of a group is unrealistic** for a new product. Groups of around 1 lakh businesses need ₹10,000+/month per customer.
- **Three levers reach the target**, usually in combination:
  1. **Price per customer:** start with a wedge, then expand into the full system so revenue per customer grows (for example ₹5,000 → ₹12,000/month).
  2. **Number of customers:** pick groups with several lakh businesses.
  3. **More products to the same customers:** a second and third module once the first is trusted.
- **Example path:** a ₹5,000/month wedge that expands to ₹12,000/month per customer reaches ₹50 Cr with about 3,500 customers.

### Milestones on the way

| Annual revenue | Per month | Customers at ₹5,000/month | Customers at ₹12,000/month |
| --- | --- | --- | --- |
| ₹1 Cr (first proof) | ≈ ₹8.3 lakh | 167 | 70 |
| ₹5 Cr | ≈ ₹41.7 lakh | 834 | 348 |
| ₹20 Cr | ≈ ₹1.67 Cr | 3,334 | 1,389 |
| **₹50 Cr (target)** | **≈ ₹4.17 Cr** | **8,334** | **3,473** |

**Speed matters as much as size.** An idea that reaches its first ₹1 lakh/month in 3 months beats one with a higher ceiling that needs 18 months to sell. Every candidate is judged on both: *can it reach ₹50 Cr*, and *how soon does it earn its first revenue*.

---

## 2. Product degrees

Every idea found inside a group falls into one of three degrees.

| | 1st degree — the system | 2nd degree — one job | 3rd degree — a fix |
| --- | --- | --- | --- |
| Definition | The management system the business runs on | Software that owns one function end to end | An add-on or extension that fixes one task inside an existing tool |
| Industry term | System of record | Point solution | "A feature, not a product" |
| Example (small hospitals) | HMS/HIS: OPD, IPD, billing, pharmacy, lab | Insurance/TPA desk: pre-auth, claims, deductions | A helper for the Ayushman claims portal |
| Ticket price | Highest | Much lower | Lowest |
| Build effort | Highest | Medium | Lowest |
| Competition | Many established vendors | Many, competitive pricing | Often none, or a past attempt |
| Willingness to pay | Highest (it runs the business) | Medium | Lowest (pain may not be worth paying for) |
| Switching needed | Yes, a full migration | Partial | None (works beside existing tools) |

**General pattern:** as the degree rises, price, build effort and switching cost fall, and so does willingness to pay.

**The exception that matters:** willingness to pay follows *money*, not degree. A 2nd- or 3rd-degree product that directly brings cash in (claims paid, dues collected, fees received) or satisfies a forced compliance rule can command a 1st-degree price. In "painkiller vs vitamin" terms, cash-linked pains are painkillers at any degree.

---

## 3. Three ways to enter a market

| Approach | What it means | Main risk | Where it usually lands |
| --- | --- | --- | --- |
| **A. New idea** | Build something that doesn't exist yet | The pain may not be worth paying for | Degree 3, sometimes 2 |
| **B. Better rebuild** | Rebuild an existing tool with the fixes users ask for | Customers won't switch unless the pain is severe; the new tool must be clearly better (often "10×") | Degree 1 or 2 |
| **C. Wedge, then expand** | Enter with a 2nd-degree job the customer **already pays someone for** (a vendor, consultant, CA or a staff hire), do it better and *beside* the existing system, then grow into the full system from inside | Choosing a wedge that doesn't lead anywhere | Starts at degree 2, grows into degree 1 |

**Approach C is preferred.** It avoids A's "not worth paying for" risk, because the pain is severe and cash-linked, and B's switching risk, because nothing is replaced on day one. Many large vertical-software companies grew this way: Toast (payments → full restaurant software), ServiceTitan (dispatch → full trades software), Veeva (pharma CRM → industry cloud).

A good wedge has four properties:

1. **Already paid for today (proven):** someone in the group already pays a vendor, consultant or staff member for exactly this job. A pain with no payment behind it is still a guess, however big the pain looks (MSME receivables, Nov 2026; the small-lender "compliance desk", Dec 2026).
2. **Severe, frequent pain**, ideally tied to cash or compliance.
3. **No switching:** it works alongside the current system and data.
4. **An expand path:** the data it holds naturally leads toward the full system.
5. **Works worldwide:** the same job exists, with the same shape, in many countries, and products for it are already sold outside India. A job tied to one country's regulator or registry (RERA, RBI/CKYC, GST, EDPMS) fails.

**How to find a wedge that is already paid for:** list everything the group pays outsiders for today (software, consultants, CAs, agencies, outsourced staff, government-mandated services), mark which are proven (public prices, vendors, job posts, ads) and which are guesses, then pick the wedge only from the proven list. Do not start from a problem and invent a service for it.

---

## 4. Selection rules

### The four gates (pass all before scoring)

| Gate | Question | Proof needed |
| --- | --- | --- |
| **1. Paid for today** | Does someone in the group already pay for exactly this job? | Vendors or consultants selling it with customers, public prices, job posts for it, or buyers saying what they pay |
| **2. ₹50 Cr math** | At the price after expansion, are the customers needed under ~5% of the group? | Section 1 table with a sourced group count |
| **3. Leads to degree 1** | Does the wedge's data lead naturally into the system they run on? | The degree-1 system is named and the path is written down |
| **4. Wedge works worldwide** | Is the wedge itself (not only the later system) a job that customers in many countries do and pay for? | Products for this job sold in 2+ other countries, and counts of the customer type there; any country rules are a small module, not the core of the job |

An idea that fails gate 1 goes back to research, not to calls about our invented service: find out what they *do* pay for and enter there. Gate 4 applies to the **wedge itself**: an India-only wedge fails even if the degree-1 product could travel later (small lenders, Dec 2026).

### Rules

1. **Prefer a wedge over the full system.** In every business group researched so far, the 1st degree is crowded (25–85 vendors competing on price).
2. **Follow the money.** Rank pains by how directly they affect cash coming in, or by whether a rule forces them.
3. **First revenue before the biggest revenue.** A cash-linked wedge sells faster; the full system is the expansion, not the entry.
4. **Work beside, don't replace.** Avoid any product whose first step requires the customer to abandon their current system.
5. **Evidence from at least 3 platforms.** A pain seen on only one source is a hypothesis, not a finding.
6. **The price must reach the target.** At the expected price, including the expansion price, the customers needed for ₹50 Cr/year (section 1) must be under ~5% of the group.
7. **Talk to 5 buyers before building.** Ask what the pain costs today in staff hours, consultants, money lost or late payments.

---

## 5. Scoring a candidate idea

Score each criterion 1–5. Weight × score, summed; maximum 100.

| Criterion | Weight | 5 means | 1 means |
| --- | --- | --- | --- |
| Cash or compliance link | 4 | Directly brings money in or is legally required | Nice to have |
| Pain evidence | 4 | Top pain on 4+ platforms with counts and quotes | One weak source |
| No switching needed | 3 | Works beside current tools | Requires replacing the core system |
| Competition gap | 3 | No or few focused competitors | Crowded, price war |
| Price vs target | 2 | Under 2% of the group needed for ₹50 Cr/year | Over 10% needed |
| Reachability | 2 | Clear paid channel (Meta, search) plus a community | No proven channel |
| Speed to first revenue | 1 | Sellable MVP in ~1 month | 6+ months to a sellable product |
| Expand path | 1 | Data leads directly toward the full system | Dead end |

**Read the total:** 75+ = shortlist and start buyer conversations · 60–74 = keep, research more · below 60 = drop.

---

## 6. Reading the research signals

What each source reliably shows, based on twelve business-group analyses (K-12 schools, CA firms, small hospitals, MSME manufacturers, auto dealerships, distributors, exporters, real estate developers, government contractors, private colleges, freight forwarders, pharma manufacturers).

| Signal | What it means |
| --- | --- |
| "Free download", "price", "cheapest" searches | Price-sensitive buyers and a crowded 1st degree |
| Dozens of new, near-identical Meta advertisers | Crowded category; avoid a head-on product |
| Meta ads running 200+ days | A message or offer that pays off for that seller |
| Demo videos with many views but almost no comments | Buyers research quietly; look for pain in reviews, search and Reddit instead |
| Paperwork that blocks cash (fees, claims, receivables, reconciliation) | The recurring hidden pain in Indian B2B groups; usually the best wedge |
| Government schemes or rules rising in Trends | Sudden demand (Ayushman/ABHA, the MSME 45-day rule, NABH, ABDM); watch the "rising" lists |
| Maps and customer-app reviews | Where the business fails *its* customers (communication, waiting, status), which points at the owner's operational gap |
| Reddit | Useful for the customer's view of Indian businesses; Indian owners rarely post there |
| YouTube comments, Meta ad copy, search queries | The best sources of the Indian business owner's voice |

---

## 7. Process: from group to decision

1. **Pick the group** from the group list (India groups paying ₹2,000+/month, or a clear global group). Check early that the same customer type exists in other countries (gate 4).
2. **Collect** with the group-analysis skill (`node run.mjs <group>`; all 7 platforms, about 40 minutes).
3. **Map what they already pay for:** every outside vendor, consultant, CA, agency or outsourced job, with the proof and the price. Label each "proven" or "guess".
4. **Map the degrees:** name the 1st-degree system the group runs on, then list 2nd- and 3rd-degree pains.
5. **Pick wedge candidates only where a paid job (step 3) meets a severe pain (step 4)** with evidence from 3+ platforms, tied to cash or compliance.
6. **Run the four gates** (section 4), then **score** what passes (section 5).
7. **Validate without pitching:** 10 buyer conversations asking what they pay outsiders for today, who does this job, what goes wrong and what it costs. Only then offer to do the job.
8. **Record** the result in section 8 and the change log.

---

## 8. Current candidates

Customer counts are for **₹50 Cr/year**. "Wedge only" uses the entry price; "after expansion" assumes the wedge grows into more of the full system.

| Group | 1st degree (crowded) | Best wedge | Degree | Cash / compliance link | Wedge price | Customers needed (wedge only) | Price after expansion | Customers needed (after expansion) | Share of group (after expansion) | Key evidence | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Small real estate developers (India) | Sales CRMs (~20 on Meta), construction apps (Powerplay, Onsite), ERPs (Farvision) | Project milestone desk: one verified milestone drives buyer demand letters, buyer updates and the RERA quarterly report | 2 | Buyer instalments collected on time; RERA penalties avoided | ₹15,000/mo | 2,778 (5.6%) | ₹30,000/mo (+ channel-partner payouts, CRM sync, site progress) | 1,389 | 2.8% of ~50K (estimate) | 8,212 MahaRERA projects got show-cause notices for missed QPRs; ~36 RERA quarterly searches; payment disputes and possession delays top the buyer complaints on Maps; one post-sales competitor (Buildesk), no RERA software on Meta | Shortlist (high ability to pay; Reddit incomplete) |
| Exporters (India) | Doc software, payment platforms (Skydo), refund consultants, bank closure desks (fragments) | Export money-and-compliance desk: each shipping bill tracked to payment, eBRC, EDPMS closure, RoDTEP/drawback, IGST refund; LUT and realisation alerts | 2 | Incentives and refunds recovered; bank closure fees and penalties avoided | ₹8,000/mo | 5,209 (3.5%) | ₹20,000/mo (+ export documents, buyer payments and factoring) | 2,084 | 1.4% of ~1.5L (estimate) | Bank closure ₹400/bill = "16% of my turnover" (⬆1,168); ₹15.77 L LUT demand; 505 RoDTEP/drawback + 216 EDPMS searches; one tracking tool seen, demo-only | Shortlist (high ability to pay; data access unverified) |
| Distributors & wholesalers (India) | Billing ERP (Tally/Marg) + brand SFA apps | Retailer credit and collections (outstanding, WhatsApp reminders, salesman receipts, credit limits) | 2 | Money owed by retailers collected | ₹3,000/mo | 13,889 (2.3%) | ₹8,000/mo (+ order taking, retailer credit score) | 5,209 | 0.9% of ~6L | "Don't start without bouncers and extra capital" (⬆527); ₹1.4 Cr outstanding stuck (⬆88); 64 payment-reminder searches; collections tools barely advertised | Deprioritised: low ability to pay (their tools cost ₹300–850/mo) |
| MSME manufacturers (India) | Manufacturing ERP (~45 vendors) | Receivables and 45-day-rule collections | 2 | Dues collected | ₹5,000/mo | 8,334 (2.8%) | ₹12,000/mo (+ production, labour) | 3,473 | 1.2% of ~3L | 45-day rule Breakout; "₹6.5 Cr payment stuck" (⬆1,400); no software competitor seen | Shortlist |
| Private K-12 schools (India) | School ERP (~85 advertisers) | Fee collection autopilot | 2 | Fees collected | ₹4,000/mo | 10,417 (3.1%) | ₹10,000/mo (+ admissions, parent app) | 4,167 | 1.2% of ~3.4L | Fee collection the #1 pain on 4 platforms | Shortlist (WhatsApp dependency) |
| Small hospitals (India) | HMS/HIS (~25 vendors on Meta) | Insurance/TPA/Ayushman desk | 2 | Claims paid faster and in full | ₹8,000/mo | 5,209 (8.7%) | ₹20,000/mo (+ HMS modules) | 2,084 | 3.5% of ~60K | Top pain on 5 platforms; 2–3 sellers; Ayushman +114% YoY | Shortlist (needs expansion to reach ₹50 Cr) |
| Car & two-wheeler dealerships (India) | OEM-mandated DMS (locked in) | Service-desk communication and follow-up (status, estimates, bills, reminders) | 2 | Service revenue retained (the dealer's recurring profit) | ₹10,000/mo | 4,167 (6.9%) | ₹25,000/mo (+ sales lead follow-up, used-car module) | 1,667 | 2.8% of ~60K | Service = 68% of low two-wheeler and 41% of car-showroom reviews; owners reply to 55% of reviews; dealer software barely advertised | Research more (OEM lock-in; PSF CRMs exist) |
| Government contractors (India) | Tender alerts (BidAssist ₹200–600/mo), filing consultants, site apps (Onsite, Powerplay) | Contract money desk: EMD, security deposit, BG and RA-bill tracking, deductions reconciled | 2 | Deposits released and bills paid sooner | ₹3,000/mo | 13,889 (4.6%) | ₹8,000/mo (+ RA bill/MB generation, surety/BG referrals) | 5,209 | 1.7% of ~3L (estimate) | 295 bank-guarantee + 122 EMD-refund searches; 337 GST/TDS comments; ₹6.5 Cr payment stuck (⬆1,400); paid tools seen cost ₹200–600/mo | Research more (willingness to pay unproven; bribes dominate) |
| Private colleges (India) | College ERPs (Camu, MasterSoft, Linways), admissions CRMs (LeadSquared, Meritto) | Accreditation evidence desk: year-round evidence, CO-PO attainment, NAAC/NBA/NIRF reports from one record | 2 | Accreditation kept or improved, so admissions are protected | ₹20,000/mo | 2,084 (7.0%) | ₹40,000/mo (+ fee ledger, review responses, ERP sync) | 1,042 | 3.5% of ~29.7K | 35 colleges advertise their NAAC grade; NAAC targets 90%+ accredited in 5 years; 243 IQAC searches; no accreditation tool advertised; but NAAC searches -47% and little staff voice | Research more (high ability to pay; staff evidence thin) |
| Freight forwarders & customs brokers (India) | Forwarding systems (CargoWise, Logi-Sys, Magaya; Shipthis $89/user) | Client status and charges portal: shipment milestones, free-day countdowns, charges shown up front | 2 | Fewer disputes over surprise charges; detention avoided | ₹10,000/mo | 4,167 (16.7%) | ₹25,000/mo (+ quote desk, job costing, billing) | 1,667 | 6.7% of ~25K (estimate) | No response is the top Maps complaint (57 of 164); 284 bill-of-entry status + 215 detention searches; CargoWise called clunky on Reddit | Below target math in India (group too small; viable only as a global product) |
| Pharma & nutraceutical manufacturers (India + global) | eQMS (MasterControl, Veeva, Qualio; SimplerQMS from $17,500/yr), Indian QMS (AmpleLogic, Caliber) | Lightweight GMP compliance desk: version-locked documents, logbooks, deviation/CAPA/change control, training, Schedule M gap analysis | 2 | Audits passed; licence kept (revised Schedule M) | ₹15,000/mo ($500 global) | 2,778 (26.5% of India) | ₹35,000/mo ($1,200 global) | 1,191 India / 414 global | 11.3% of ~10.5K India; 0.7% of ~60K global (estimate) | Only ~26% of MSME units had Schedule M upgrade plans before the 1 Jan 2026 deadline; Schedule M searches +103%, data integrity +162%; "fired for signing an outdated batch record" (⬆143) | Global-first (India too small; India as proving ground) |
| Small lenders: base-layer NBFCs and Tier 1–2 urban co-op banks (India; similar lenders abroad) | Core banking / loan systems (Nucleus, Infrasoft, Finacle, Perfios, Finflux…); NUCFDC "Bank in a Box" for co-op banks | KYC cleanup and upload to the central KYC registry (paid today: CKYC upload vendors exist; 132 of 367 RBI fines in 2025–26 were for KYC), then credit-bureau files and other RBI checks | 2 | RBI fines and public naming avoided | ₹25,000/mo (to confirm) | 1,667 (18.5%) | ₹1,00,000/mo as their loan system | 417 | 4.6% of ~9K (estimate) | RBI fined 367 small lenders in 2025–26; CKYC searches +125%; NBFC compliance filing already sold at ₹30,000–1,00,000/yr; same lender types abroad: ~1,345 BPRs in Indonesia, ~785 microfinance banks in Nigeria, ~176 deposit-taking SACCOs in Kenya | **Parked (14 Dec 2026): fails gate 4.** The wedge (KYC / RBI compliance) is India-only; only the later loan system travels |
| CA firms (India) | Practice management (Zoho, ICAI entering) | Client status and document collection | 2 | Indirect (client retention) | ₹2,500/mo | 16,667 (16.7%) | ₹6,000/mo | 6,945 | 6.9% of ~1L | Communication the top Maps complaint; reconciliation the top search cluster | Below target math: group too small at this price |

Prices and group sizes are estimates until buyer conversations and sourced counts confirm them.

**Pattern across groups:** the 1st degree is crowded in every business group, and the strongest wedge is almost always the step where **money comes in**: claims, receivables, fees.

**What the ₹50 Cr target changes:** no wedge reaches ₹50 Cr on its entry price alone at a realistic share. Every shortlisted path depends on **expanding revenue per customer** (wedge → more of the full system), so the expand path (section 3) is a requirement, not a bonus. Large groups (MSME manufacturers, schools) clear the target math most easily. Distributors also clear it on share (0.9%) but are deprioritised: their current tools cost ₹300–850/month, so a ₹8,000 price is a big jump. Exporters combine high ability to pay with a cash-and-compliance wedge (₹20,000/month after expansion, 1.4% share). Real estate developers can pay the most (₹30,000/month after expansion, 2.8% share), but their entry price needs 5.6% of the group. Small hospitals work only with a strong expansion into HMS. Dealerships pass the math only at a high price (₹25,000/month after expansion), which their size can support. CA firms fall short at current price assumptions.

**Next steps:** score the three shortlisted wedges (section 5) including their expansion price, then run 5 buyer conversations for the top two.

---

## 9. Change log

| Date | Change |
| --- | --- |
| 2026-10-27 | Guide created: product degrees, entry approaches, selection rules, scoring, signal guide, process |
| 2026-10-27 | Candidates added from 4 business groups: small hospitals, MSME manufacturers, K-12 schools, CA firms |
| 2026-10-29 | Exam-aspirant groups (LSAT, MCAT, GMAT) removed: they were collector test runs, not target groups |
| 2026-10-29 | Target changed from a ₹50 Cr valuation to **₹50 Cr revenue per year** (≈ ₹4.17 Cr/month). Customer math, milestones, rule 6, scoring thresholds and candidate counts updated; expansion pricing added to the candidates |
| 2026-10-29 | Car & two-wheeler dealerships added: best wedge is service-desk communication and follow-up; passes the ₹50 Cr math only at ~₹25,000/month after expansion; status research more |
| 2026-10-30 | Distributors & wholesalers added: retailer credit and collections wedge; smallest share needed (0.9% after expansion); shortlisted |
| 2026-11-02 | Exporters added: export money-and-compliance desk wedge (₹8,000 → ₹20,000/month); shortlisted. Distributors deprioritised for low ability to pay |
| 2026-11-02 | Small real estate developers added: project milestone desk wedge (₹15,000 → ₹30,000/month); shortlisted |
| 2026-11-02 | Competitor prices confirmed from vendors' own pages for all shortlisted groups (new competitor-pricing collector). TranZact charges MSMEs ₹8,333–30,000/month and Fedena charges schools ₹50,000–1,00,000/year, so the MSME and school price assumptions hold. Distributors' tools cost ₹290–1,150/month, which confirms they are deprioritised |
| 2026-11-02 | Government contractors added: contract money desk wedge (₹3,000 → ₹8,000/month); research more: paid tools seen cost ₹200–600/month and the loudest pains (bribes, GST rules) are not software problems |
| 2026-11-02 | Private colleges added: accreditation evidence desk wedge (₹20,000 → ₹40,000/month); research more: highest ability to pay, but staff voice is thin and compliance interest is falling |
| 2026-11-03 | Freight forwarders & customs brokers added: client status and charges portal (₹10,000 → ₹25,000/month); below target math in India (~25K firms), viable only as a global product |
| 2026-11-03 | Pharma & nutraceutical manufacturers added (India + global): GMP compliance desk (₹15,000 → ₹35,000/month; $500 → $1,200 global); global-first, with India too small (~10.5K units) but urgent under revised Schedule M |
| 2026-11-05 | Exporters deep dive (export money-and-compliance desk): RBI's 2026 export rules (from 1 Oct 2026) cut realisation to 9 months (12 for rupee trade) and let bills up to ₹10 lakh close on the exporter's declaration, so bank closure now costs ₹25–100 for small bills. Value moves from closure fees to deadlines, RoDTEP and IGST refunds. Four direct competitors found (Axodian free beta, Seasaw ₹18,000/month listed, EXIM Shift, OptiEXIM), not one. Score drops 64 → 58 (India rank 3 → 4) |
| 2026-11-05 | Private colleges deep dive (admissions conversion CRM): only 1.06% of enquiries enroll and same-day replies convert 2× (Meritto Enrollment Index 2026, 4.3 crore enquiries). Ability to pay confirmed: Meritto averages ₹9.8 lakh per customer a year (FY26 revenue ₹115.6 Cr, 1,183 customers, IPO filed). Crowded: 10 competitors counted, from Meritto, LeadSquared and Salesforce to ₹799–899/user tools. Score 62 → 61, still India #3; needs a sharp angle (small colleges, results-based pricing) or loses to the accreditation desk |
| 2026-11-05 | Real estate developers deep dive (project milestone desk): enforcement is real: MahaRERA flagged 8,212 projects for missed QPRs (₹50,000 penalty, possible sales freeze) and suspended 4,812 lapsed projects in 2025; Karnataka fines ₹25,000 per missed update; Tamil Nadu made three project bank accounts mandatory from 1 Jan 2026. Competitors 2 → 4: ReraDesk sells RERA-only filing at ₹29,999/project/yr (≈₹2,500/month), which caps the RERA half of the price; demand letters and collections must carry the rest. Score 64 → 61, still India #2 (tied with the admissions CRM) |
| 2026-11-05 | Private colleges deep dive (accreditation evidence desk): only 11,268 of 43,796 colleges (~26%) and 561 of 1,074 universities hold NAAC accreditation, and NAAC's chairman says it is still voluntary; repeat cycles fall off (5,505 second, 811 fourth). NAAC is moving to binary accreditation plus maturity levels L1–L5, online-only assessment for colleges, and a "One Nation One Data" single upload; the VBSA Bill may replace the regulators. Competitors 4 → 9 (Kramah 200+ institutions, iCloudEMS 150+, vmedulife 800+, PI-360, Linways, MasterSoft…), all demo-priced; consultants charge ≈₹2–10 lakh per cycle. Score 58 → 54, India rank 5 → 7 |
| 2026-11-05 | Willingness-to-pay test added: does anyone already pay a service or standalone tool for exactly this task? (hand-scored with evidence, plus a scan of Naukri jobs, Google ads/prices and buying-intent searches: `wtp-scan.mjs`). It is 25% of the idea score. New India top 5: admissions CRM 68, RERA milestone desk 66, export compliance desk 66, MSME receivables 62 (falls from #1: only cheap tools and a free government portal, nobody pays for this alone), school fee collection 59. Hospital TPA desk (59) and GMP compliance (57) rise on strong paid-alone evidence |
| 2026-11-06 | MSME receivables (45-day rule) dropped: 25 factories emailed with no replies, and the willingness-to-pay check found nobody paying for this alone (cheap tools, free government portal). Focus moves to the real estate RERA milestone desk and the exporters' compliance desk |
| 2026-12-07 | Real estate milestone desk: **hard to make ₹50 Cr a year from this idea and this group.** Subscription realistically tops out ~₹25–30 Cr; ₹50 Cr needs ~1,800 paying developers at ~₹18,000/month plus a home-loan referral line (banks pay agents ~0.25–1% per loan), while Sell.Do, with a listed parent (Aurum PropTech, ₹424 Cr FY26 income, mostly home-sales distribution), added only ~40 developer customers in FY26. If calls don't show a faster route, look at other groups |
| 2026-12-07 | Small lenders (NBFCs, urban co-op banks) added outside the original list, picked with the new ₹50 Cr test after real estate fell short. RBI fined 367 small lenders in 2025–26 (297 co-op banks, 70 NBFCs; ₹13.9 Cr), 36% for KYC failures (late CKYCR uploads); CKYC searches +125%. No focused compliance product exists; lending software is demo-priced at ~₹30–50 lakh/yr; credit societies pay only ₹5,000–80,000, so they are out. ₹50 Cr looks reachable as the loan system (~420 lenders at ₹1 lakh/month) with a compliance desk as the wedge (₹25,000 → ₹40,000/month) |
| 2026-12-12 | **Method changed: the wedge must be a job the customer already pays for today.** New "four gates" before scoring: paid for today, ₹50 Cr math, leads to degree 1, can go global. Process gains a "map what they already pay for" step and no-pitch validation calls. Why: the small-lender "compliance desk" was built from proven fines but an unproven service; the wedge there moves to KYC cleanup and upload, which lenders already buy. Global added as a goal: the degree-1 product must sell abroad (India first) |
| 2026-12-14 | **Gate 4 tightened: the wedge itself must work worldwide**, not only the later degree-1 product. The three core rules are now: expandable to ₹50 Cr a year; the wedge is a job customers already pay for with products that exist; the wedge is not India-exclusive. Small lenders parked: its KYC / RBI wedge is India-only. India-only wedges elsewhere fail too (RERA desk, exporters' desk, TPA/Ayushman desk, contract money desk) |
| 2026-12-14 | **Pharma GMP chosen.** Wedge: a lightweight eQMS for small drug, API and supplement plants (paid for alone: Qualio 250+ customers at ~$10M/yr in 2021, MasterControl 1,000+, Greenlight Guru 1,000+). Degree 1: QMS + batch records + equipment, the path MasterControl took (Mx 2019, 150+ customers by 2023; Qualer 2025). ₹50 Cr ≈ 200–500 plants worldwide. Deep dive: `app/_components/idea-detail/ph-gmp.ts` |
| 2026-12-15 | **Idea finalised: pharma GMP eQMS, foreign-first.** Core $600/month per factory (≥ ₹50,000 per client), Docs $300, Plant $1,500; Indian export factories (873 on FDA's register) count as foreign. Main obstacle: factories stay on paper until forced, so we sell at trigger moments (CGMP warning letters: 27 in 2021 → 118 in 2026). Step 3 closed; step 4 started (workflows, competitor products and sales, leads, outreach). |
| 2026-12-16 | **First group chosen for pharma eQMS: small and mid Indian FDA-registered drug and API exporters** (~630 factories: 487 single-site makers + ~145 small groups; Gujarat, Telangana, AP, Maharashtra). Scored 5 groups on 8 factors: US small drug makers 33/40, India 32, US supplements 27, EU 26, China 22. India first anyway because trust (the cure for "stay on paper") is built in person; US drug makers are group 2 on the same product. FDA FY2025: 713 drug 483s, 44% of 2,837 drug citations on rules we cover; supplement 483s centre on specs and batch records (degree-1 features). Learning: score groups on reachability and trust, not only size and price. [pharma-first-group.md](pharma-first-group.md) |
| 2026-12-16 | **India price range for the first group (Core, per factory per month):** ceiling ₹1–1.2 lakh (near SimplerQMS ₹1.22 lakh); list ₹50,000 ($600); design-partner floor ₹30,000 for the first 5 (annual, 24-month lock); never below ₹25,000 (generic ISO tools such as Effivity sit at ₹2k–22k). Anchors: GMPPro ₹25,000 per user per year (≈ ₹52,000/month for 25 users); QA manager ₹10–20 lakh a year. Learning: price per factory with unlimited users beats per-user Indian tools; India alone at ₹50k gives at most ₹38 Cr a year, so India is for references, not the ₹50 Cr. [pharma-eqms-product.md §7](pharma-eqms-product.md) |
| 2026-12-16 | **Target-group research doc written** ([pharma-target-group.md](pharma-target-group.md)): 663 factories (Telangana 129, Gujarat 121, AP 92, Maharashtra 88; 64% API-only); 112 Indian firms on FDA import alert 66-40 (27 in our group); FDA unannounced share in India 47% → 87% (FY25 → FY26); in 39 Indian letters FDA told 29 to hire a consultant and 15 cite torn, discarded or backdated records. Learning: "ready every day" (surprise inspections) and "no record can go missing" are the two lines; consultants are the channel at the trigger. |
| 2026-12-17 | **Moved from research to build.** Demand is proven (incumbents earn well), so the open question (₹50k from small exporters) is answered by selling, not by more research. Step 5 "build and sell together" started; design doc written ([pharma-eqms-design.md](pharma-eqms-design.md)). Learning: buyers (QA head, MD) and users (QA executives, IPQA, operators) are different people; buyers decide which problem, users decide how screens work, regulations decide what must be true. Run a paid user panel alongside buyer calls, then design-partner plants with usage per role plus a monthly MD report. |
| 2026-12-31 | **How small pharma plants move off paper (every path, with proof).** They rarely shop for an eQMS; they switch when a trigger (FDA letter, records request, surprise inspection, Schedule M, customer audit, growth) meets a trusted voice that names a tool. FDA itself recommends a consultant in 181 of 242 CGMP letters since Jan 2025 (29 of 39 Indian), yet only 4 letters record an electronic-system commitment, so the consultant decides the "how". Teaching beats demos on YouTube (Schedule M explainers 10–14k views, Hindi data-integrity video 2.25 lakh; Indian vendor demos 400–700); Google India has no paid eQMS ads; Indian buyers rate reviews (45%) and search (42%) highest; no eQMS vendor runs Meta ads in India. Blocks: cost 36%, implementation time 26%, and failed past projects (7 of 10 fail, Vector 2025). Learning: sell at the trigger, through consultants (≈20% referral, the Qualio mark), with teaching content and a small first step; proposed product adds: consultant workspace, public readiness check, customer-audit pack, public price page. [pharma-conversion-paths.md](pharma-conversion-paths.md) |
| 2027-01-02 | **Demo first** chosen over "find a factory first" and "build everything first". A small clickable demo goes to 10 QA people by 30 Jan; only the confirmed flow gets built; one factory trial by 13 Feb. Learning: reach the people who do the work before the people who sign, and limit what is built before the first conversation. [roadmap.md](roadmap.md) step 5.0 |
