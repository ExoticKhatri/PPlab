# Pharma eQMS: the first group we build for

Full research on this group: [pharma-target-group.md](pharma-target-group.md).

Decided 16 Dec 2026. Part of roadmap step 4 ("Know the market"). Product: [pharma-eqms-product.md](pharma-eqms-product.md).

## The answer

**Small and mid Indian factories that make drugs or APIs for the US market and are registered with FDA.**

- **Who:** companies with one factory (or a few), not the big names such as Sun, Cipla, Aurobindo or Biocon.
- **How many:** 487 single-site makers, plus about 145 small 2–5-site groups. Call it **~630 factories**.
- **Where:** mostly Gujarat, Telangana, Andhra Pradesh and Maharashtra.
- **Price:** USD, Core at **$600/month (≈ ₹50,000)**. These factories earn in dollars, and an FDA problem can stop their US sales.
- **Who we talk to:** the QA head, with the plant head or owner deciding.

These factories go on the same product without any change:

- **Second:** small US drug makers (823 single-site makers on FDA's register).
- **Third:** US supplement makers. They need spec and batch-record features first.

## Why this group (data, collected 14–16 Dec 2026)

We scored five candidate groups on the eight things that decide a first group. Each score is 1–5, and the facts behind every score are listed below the table.

| | India FDA-registered small exporters | US small drug / OTC makers | US supplement makers | China API makers | EU small makers |
|---|---|---|---|---|---|
| Size of the group | 3 (~630) | 4 (823 single-site) | 4 (≈12,000 facilities, ~400 real manufacturers) | 2 | 4 |
| How often a trigger hits them | 5 | 5 | 2 | 4 | 2 |
| How well FDA's findings match our 6 modules | 5 | 5 | 3 | 4 | 4 |
| Can pay $600/month | 3 (unproven) | 4 | 4 | 2 | 4 |
| Competition aimed at them | 3 | 2 | 3 | 3 | 2 |
| Can we reach them (list, names, visits) | **5** | 4 | 2 | 1 | 2 |
| Earns in dollars (foreign-first fit) | 4 | 5 | 5 | 4 | 5 |
| Where we expand next | 4 | 4 | 4 | 2 | 3 |
| **Total (of 40)** | **32** | **33** | **27** | **22** | **26** |

US small drug makers score one point higher on paper. **We still start with India, on purpose.** The thing that kills this product is "they stay on paper" (see the product doc). Overcoming that needs trust: site visits, a known face, references. We can only build that trust in person in India. Once we have 5–10 Indian references, the US group is the same product and the same pitch. We then sell to it at US prices, with case studies in hand.

## The facts behind the scores

**Size**

- FDA's drug register, our count: India has 777 manufacturing sites. Of these, **487 belong to single-site companies**. Leaving out the big names, 518 entries are single-site (all operations) and 145 belong to 2–5-site groups.
- Of the single-site non-big Indian entries, **330 make only APIs** and 171 make only finished doses.
- By state (single-site, non-big): Gujarat 104, Telangana 82, Maharashtra 55, Andhra Pradesh 52, Karnataka 24, Himachal Pradesh 14, Tamil Nadu 14.
- The US has 1,192 manufacturing sites, 823 of them single-site. **[proven: FDA drug establishment register, our count, 16 Dec 2026]**
- Supplements: FDA says its ~600 inspections a year cover about 5% of known supplement facilities. That implies roughly 12,000 facilities, most of them packers, distributors and brands rather than makers. IBISWorld counts 377 US vitamin and supplement manufacturing businesses (2026). **[confirmed: FDA's supplement program director via NutraIngredients-USA, 23 Apr 2025; IBISWorld 2026]**

**Triggers (the moment they will listen)**

- FDA issued **713 Form 483s to drug sites in FY2025** (Oct 2024–Sep 2025). That is about 1 in 10 of the world's ~7,200 registered drug sites per year. **[proven: FDA FY2025 inspection-observations spreadsheet, our count]**
- CGMP warning letters since January 2025: **India 39, US 119 (18 of them supplement makers), China 37**. **[proven: FDA warning-letter list, our count]**
- Indian sites also get **import alert 66-40**, which stops all their US shipments. Recent cases include Alchymars ICM (19 May 2026) and Dabur's Silvassa plant (10 Jun 2026). For an exporter this is the costliest possible outcome, so prevention sells.
- Supplements: about 720 US supplement inspections in FY2025, 47.6% with citations, so ~340 cited sites a year spread across ~12,000 facilities (under 3% per year). **[confirmed: ConsumerLab FOIA data, 10 Sep 2026]**

**Fit with what we build**

- Of the 2,837 drug citations on FY2025 483s, **1,260 (44%) are on rules our first product covers**. The top three are all ours:
  - 211.22(d) quality-unit procedures not written or not followed: 243
  - 211.192 investigations: 164
  - 211.100(a) no written procedures: 162

  **[proven: FDA FY2025 spreadsheet]**
- Supplement 483s centre on product specifications (111.70(e) 188, 111.70(b) 177) and batch and master records (111.260 103, 111.210 93, 111.205 75). Those are the spec and batch-record features we planned as the next product (degree 1), not the first one. So supplements need more product before they fit.
- API makers are inspected under ICH Q7, not Part 211. The same jobs are required there: written procedures, investigations, change control, training and a quality unit, so our modules apply unchanged.

**Ability to pay**

- At $600/month (₹6 lakh a year), the price is small next to what a 66-40 import alert costs a plant whose buyers are in the US.
- The main Indian vendor, AmpleLogic, does not publish prices. G2 says its users report the highest cost level and an 8-month average implementation. Its listed customers are big names (Biocon, Cipla, Serum Institute). **[confirmed: G2, Capterra listings, undated]** That leaves the small exporter under-served.
- **Unproven:** whether small Indian exporters will pay $600. This is the first thing the 10 calls must test (see the gate below).

**Reach**

- **We already hold FDA's list of all 873 Indian registered entries, each with a named contact and email** (kept in raw/, not committed).
- Factories are clustered in four states, so one trip can cover a whole cluster. We share their time zone and language. None of this is true for the US, China or EU groups.
- Supplement facility registrations are not published by FDA, so there is no list to work from.

## What the 242 warning letters say about each group (read 16 Dec 2026)

We read the full text of all 242 CGMP warning letters issued since January 2025 and sorted them by product type and country.

| Product type | All | US | India | China |
|---|---|---|---|---|
| OTC consumer drugs (sanitizer, sunscreen, antiseptic and similar) | 118 | 68 | 6 | 19 |
| Sterile drugs (injectables, eye drops, outsourcing facilities) | 38 | 17 | 5 | 2 |
| Other finished drugs | 37 | 15 | 12 | 4 |
| APIs | 34 | 4 | 16 | 12 |
| Dietary supplements | 15 | 15 | 0 | 0 |

**[proven: FDA warning letters, our reading]**

- **India's letters fit our first group.** Of the 39 Indian letters, 16 went to API makers and 17 to finished-dose makers (12 other finished drugs plus 5 sterile), with only 6 to OTC makers. These are the factories we picked.
- **The US group is mostly OTC makers.** 68 of the 119 US letters went to OTC consumer-drug makers. When we move to the US (group 2), the pitch will be to small OTC and contract makers, not prescription-drug plants.
- **Many letters come from records requests, not site visits.** 40 of the 242 letters (22 of China's 37, 6 of India's 39) follow FDA asking for records under section 704(a)(4). 43 letters mention records that were refused, delayed or not provided. A factory that can send clean, complete records the same day avoids this. That is exactly what document control plus the readiness score gives.
- 45 letters mention contract manufacturing, so a factory's customers also feel the risk. We can use this as a referral angle later.

## What this changes in the plan

1. **Product:** no change to the six modules. Add an **API (ICH Q7) template set** next to the Part 211 one. The SOP library and the readiness score must speak "FDA inspection of an Indian export plant": data integrity, investigations, quality-unit oversight.
2. **First 50 leads:** single-site makers in Gujarat and Telangana, in this order:
   - the Indian sites among the 39 warning letters and any recent 66-40 import alerts;
   - recent 483 recipients;
   - then the rest of the cluster.
3. **Price test:** quote Core at $600/month in every call. Note who says yes, who asks for a pilot and who says "too high, what about ₹X". Record X.
4. **Gate (unchanged from step 4):** 6 of 10 calls describe the pain, 3 would pay $600 or take a paid pilot, and 1 consultant agrees to refer. If India fails on price but passes on pain, move the first group to US small drug makers and keep India as the reference and pilot base.

## Still to collect

- The Indian sites currently on import alert 66-40, from FDA's import alert pages.
- Which of the ~630 factories got a 483 in FY2025. FDA publishes 483s only for some firms, so this will be partial.

Sources:

- [FDA Form 483 observations FY2025](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-references/inspection-observations)
- [FDA warning letters](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters)
- [FDA drug establishments current registration site](https://www.fda.gov/drugs/drug-approvals-and-databases/drug-establishments-current-registration-site)
- [Alchymars warning letter, 21 May 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/alchymars-icm-sm-private-limited-724429-05212026)
- [Dabur Silvassa import alert (Kotak Neo, 2026)](https://www.kotakneo.com/news/stocks/us-fda-import-alert-dabur-india-silvassa-plant-data-integrity-2026/)
- [ConsumerLab FY2025 supplement inspections](https://www.consumerlab.com/news/fda-supplement-manufacturing-cgmp-inspections/09-10-2026/)
- [NutraIngredients-USA, FDA ODSP director](https://www.nutraingredients-usa.com/Article/2025/04/23/fdas-odsp-director-on-inspections-gummies-and-looking-ahead)
- [AmpleLogic on G2](https://g2.com/products/amplelogic-electronic-quality-management-system-eqms/pricing)
