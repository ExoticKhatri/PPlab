# Pharma, API & supplement manufacturers (global): group analysis

**Second, deeper run: 14 Dec 2026**, focused on the chosen wedge (a lightweight quality system, eQMS, for small GMP plants). Meta covers the US, India and the UK; Google search is US; Trends is worldwide. The first run (3 Nov 2026, India-led) is summarised under "Earlier run" below. Config: [config.json](config.json). Per-platform detail: [Meta ads](meta-ads.md) · [Reddit](reddit.md) · [Google search](google-search.md) · [Google Trends](google-trends.md) · [YouTube](youtube.md) · [Competitor pricing](competitor-pricing.md) · [Play Store](play-store.md) · [Google Maps](google-maps.md).

**Data collected (14 Dec):**
- Meta: 3,922 ads from 1,863 advertisers (US, India, UK), 41 keywords
- Reddit: 1,864 posts, 41 threads, 1,444 comments (stopped early: Reddit rate limits)
- Google search: 1,312 autocomplete suggestions, 8 result pages
- Google Trends: 12 terms, worldwide
- YouTube: 183 videos, 4,565 comments
- Competitor pricing: 15 vendors, prices published by 5
- Play Store: 35 apps (off-target)
- Google Maps: 743 listings from 27 searches; 315 places read with 1,309 reviews (stopped early on purpose: too slow)

## 1. The group

Drug, API, supplement and cosmetic manufacturers that must follow GMP. Every plant must keep controlled SOPs and forms, batch records, deviations, CAPA, change control and training records, and show them to inspectors (US FDA, EU, WHO-GMP, India's CDSCO and revised Schedule M). The QA head or plant head owns this.

**Confirmed counts (15 Dec 2026):** FDA's live register lists 7,197 drug and API manufacturing sites in 80 countries (USA 3,334, China 1,056, India 873, EU 873); 4,556 of its 5,048 companies (90%) have one factory. India ~10,500 units; EU 7,292 manufacturing authorisations (third-party sum of EudraGMDP); China ~1,300–1,600; US supplement firms ~15,000 (FDA 2007 estimate). Working market ≈ 23,500 drug and API plants, ≈ 38,500 with US supplement makers. Product, edges and pricing: [docs/pharma-eqms-product.md](../../docs/pharma-eqms-product.md).

## 2. Can we reach them? Not through Meta

- **Meta:** none of the big eQMS vendors (MasterControl, Qualio, Veeva, Greenlight Guru, SimplerQMS, Scilife, QT9) run a single ad. Only one challenger, **Matrix One**, advertises: "500 life science companies… live in 2 to 6 weeks… paying enterprise prices for an eQMS everyone works around". In India there are no eQMS ads at all, only SOP-library sellers, GMP licence consultants and training courses.
- **Google search is where buyers are:** "QMS software cost per month", "MasterControl alternative", "best eQMS for small pharma company", "Qualio pricing reddit", "is sharepoint an eqms".
- **Communities:** r/MedicalDevices and r/biotech hold the buyer conversations; LinkedIn, trade shows (CPHI) and consultants are the usual channels (not collected).

## 3. Top pain points (ranked by evidence)

| # | Pain | Evidence |
| --- | --- | --- |
| 1 | **eQMS is too expensive or too heavy for small teams** | **Reddit:** "Greenlight Guru is ok but expensive… the cost is starting to hurt" (Mar 2026); "Qualio no quoted me for being too small"; "They are all expensive… not to mention the validation effort"; "Veeva is crazy expensive". **Pricing:** dedicated eQMS starts at $12,000–25,000/year. **Meta:** Matrix One's pitch "paying enterprise prices for an eQMS everyone works around". |
| 2 | **Paper, Excel and shared folders lose version control** | **Reddit:** "Fired for signing an outdated batch record attachment… QA had to assume data falsification" (142⬆, 120 comments); paper, Excel, SharePoint and Drive named 87 times vs 51 for the most-named eQMS. **Trends:** "document control" +77%, "data integrity" +102%. **FDA:** quality-unit procedures the most cited Form 483 rule in FY2025 (see idea page). |
| 3 | **Validation (Part 11) is a burden and a fear** | **Reddit:** "Why do we trust calculators in GMP but demand extensive validation of other software?" (94 comments); doubts about "prevalidated" claims. **Google:** "Which software is FDA 21 CFR Part 11 compliant?", "21 cfr part 11 compliant document control checklist". |
| 4 | **Choosing is overwhelming; systems are fragmented** | **Reddit:** "Are all eQMS pretty much the same? Overwhelmed choosing"; "split into 3 softwares and they're all just ok"; "MedTech companies seem overwhelmed by modern eQMS implementations". |
| 5 | **QA staff carry heavy manual workload (India)** | **YouTube:** CAPA (376K views), data integrity (225K), deviations (77K) teaching videos in Hindi; "Pharma job me bahut pressure hota hai" ("pharma jobs have a lot of pressure"). |

## 4. Competitors and pricing

| Product | What it does | Plan and price | Source |
| --- | --- | --- | --- |
| **Qualio** | eQMS for life sciences | **From $25,000/year** (≈$2,083/month), annual contract | Published (14 Dec 2026) |
| **SimplerQMS** | eQMS for life sciences | **From $17,500/year** (≈$1,458/month), up to 15 users | Published |
| **Greenlight Guru** | eQMS for medical devices | **From $12,000/year** ($1,000/month) | Published |
| **Intellect** | No-code QMS | **From $2,000/month**; $2,600; $4,000 enterprise | Published |
| **Effivity** | Generic ISO QMS | **$217/month** billed yearly | Published |
| **Matrix One** | eQMS for life sciences, "live in 2 to 6 weeks", 500 companies | Not public | From ads |
| **Veeva QuickVault** | Pre-configured eQMS for device start-ups, monthly plans | Not public | From Reddit |
| MasterControl (1,200+ customers), QT9 (1,200+), Scilife, ZenQMS (per user), ComplianceQuest, Dot Compliance, Ideagen, Veeva Vault QMS | eQMS | Not public (demo-led) | Checked |
| AmpleLogic, Caliber (India) | QMS, LIMS, eBMR suites | Not public (demo-led) | Checked |
| Free / DIY | OpenRegulatory (free), Confluence + Comala (free to 10 users), SharePoint, Google Drive, paper | $0 + staff time | From Reddit |

**Price band:** small life-science firms pay **$1,000–2,100/month** for a dedicated eQMS; many pay $0 and use paper or SharePoint instead.

## 5. Opportunity: lightweight eQMS for small GMP plants (the chosen wedge)

- **What:** version-locked SOPs and forms, deviations, CAPA, change control, training records, an audit pack, and a validation pack included. Pharma and supplement GMP templates (plus Schedule M for India) ready on day one.
- **Evidence:** pains 1–4 above; standalone eQMS products have hundreds to 1,200+ paying customers each.
- **Suggested price (global): $800/month to start** (below Greenlight Guru's $1,000 and well below Qualio's $2,083); **$2,000/month after expansion** (batch records, equipment and calibration).
  - **Customers needed for ₹50 Cr/year:** 620 at $800 (≈3.9% of ~16,000 counted plants); 248 at $2,000 (≈1.6%).
- **Suggested price (India): ₹20,000/month to start; ₹50,000/month after expansion.**
  - **Customers needed:** 2,083 (19.8% of ~10,500 units) at entry; 833 (7.9%) after expansion. India alone is not enough; it is the proving ground.
- **Main risks (from this run):**
  - Small firms are price-sensitive and often choose paper on purpose ("For start ups and small companies, I highly recommend a paper based QMS").
  - The low end is filling up: Matrix One, Veeva QuickVault, Effivity, free OpenRegulatory.
  - Validation work and buyers' distrust of "prevalidated" claims.
  - No Meta channel: we need search, communities and consultants.
- **Angle the data suggests:** beat "paper + SharePoint" on audit-readiness with less effort (no outdated version can be used, audit pack in one click), for pharma and supplement plants specifically. Most low-cost rivals target medical devices.

## Job-site demand (Naukri, India, 14 Dec 2026)

Live Naukri job counts for the people who do this work by hand (more jobs = more money already spent on the job). Naukri matches keywords loosely, so broad searches are inflated; the specific roles are the reliable signal.

| Role searched | Jobs | Note |
| --- | --- | --- |
| QA executive pharma | 2,174 | reliable |
| Quality assurance officer pharma | 1,257 | reliable |
| Computer system validation | 6,577 | includes IT validation outside pharma |
| CAPA | 3,616 | broad keyword |
| Document controller pharma | 153 | reliable |
| QMS executive | 139 | reliable |
| eQMS | 58 | jobs naming eQMS as a skill |
| Document control pharma | 37,110 | inflated: loose keyword match |
| IPQA | 46,532 | inflated: loose keyword match |

Google showed **no sponsored ads** for "eqms software price", "qms software for pharma india", "document control software pharma", "capa software" or "gmp consultant schedule m" (India). Autocomplete shows buying intent: "qms software price", "eqms software cost", "eqms software for pharmaceutical industry", "document control software for small business", "gmp consultants in india".

**US (web search, no totals available):** job ads name eQMS products as required skills: MasterControl, Veeva Vault, QT9, ZenQMS. A GMP document-control specialist earns $64,064–70,304 a year and a GMP QA specialist $65,000–75,000 (published postings), several times our planned $9,600/year price.

## 6. Data gaps

- **Google Maps** stopped at 315 of 600 places (supplement-maker searches have lists only). Maps shows 83% of plants have a website (India 77%, abroad 95%) and owners reply to 19% of reviews; low reviews are about orders, payments and delivery from third-party manufacturers, not quality systems. Use it as a call list, not for sizing.
- **Reddit** stopped early on rate limits (41 of up to 120 threads); re-run later to resume.
- **US/EU job totals:** Indeed and LinkedIn totals are not reachable by our tools; only sample postings.
- **Prices:** Matrix One, Veeva QuickVault, MasterControl, AmpleLogic and Caliber are not public.
- **Buyers in India:** no Indian buyer voice yet (r/IndianPharma is private; YouTube is staff).
- **Counts:** EU figure is a third-party sum; US supplement figure is a 2007 FDA estimate; home-market-only plants in other countries are not counted.
- **Play Store** is off-target for this group; skip in future runs.

## Earlier run (3 Nov 2026, India-led)

1,718 Meta ads (India and US), 74 YouTube videos, 480 Reddit posts, 144 manufacturers on Google Maps, 9 vendors priced. Findings then: zero Schedule M software ads; "schedule M" +103% and "data integrity" +162% on Trends; CAPA videos 667K views; only SimplerQMS published a price. Those findings are kept on the [idea page](../../app/_components/idea-detail/ph-gmp.ts) with their dates.
