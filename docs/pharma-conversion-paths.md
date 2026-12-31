# How our factories find an eQMS and move off paper: every path, with proof

Our group: Indian FDA-registered drug and API exporters, about 663 factories ([pharma-target-group.md](pharma-target-group.md)). Their people: [pharma-persona.md](pharma-persona.md). Written 31 Dec 2026.

**Labels:**

- **[proven]**: our own count from public data, with the collection date.
- **[confirmed]**: a published source, with its date.
- **[weak]**: a published source that is vendor-made, old, or not about our group.
- **[assumption]**: check it in the calls.

---

## The short answer

**Small factories almost never go looking for an eQMS on their own.** They switch when three things happen together:

1. **Something forces the change.** An FDA letter, a surprise inspection, a records request, a Schedule M inspection, a customer audit, or growth.
2. **Someone they trust names a tool.** Usually a consultant. Sometimes a peer plant, a workshop speaker, or a QA head who used a system at a past job.
3. **The first step is small and safe.** It has to be cheap and quick, and it must not fail like their last software project did.

The proof:

- **Paper on purpose.** On Reddit, paper, Excel, SharePoint and Drive are named 87 times, more than any single eQMS. Small firms keep paper "until you have a product that is making the company $$" **[proven: Reddit run, Dec 2026]**.
- **Rules drive the decision.** 78% name compliance as the top reason to adopt an eQMS **[weak: Sparta Systems survey, 2010, old]**.
- **Cost and time stop it.** The top barriers are cost (36%) and implementation time (26%) **[confirmed: Grand Avenue survey, Jan 2026, n=269]**.
- **Most firms are halfway.** In Indian pharma quality, 55.6% have digitised only partly and 33.3% significantly; 8.9% are planning and 2.2% have not started **[confirmed: Archimedis Digital report, Mar 2026; sample size not published, likely bigger firms]**.
- **They have been burnt before.** 7 of 10 digital projects fail to deliver, and nearly three-quarters of firms scrapped at least one tool within three years **[confirmed: Vector Consulting study of 28 CXOs at firms above ₹1,000 Cr, Sep 2025]**.

**The conventional method we replace** is paper registers, Excel and shared folders. It comes with SOP template kits and consultants. In India, Meta shows **no eQMS ads at all**. It shows an SOP-library seller (6 ads), GMP licence consultants and QA training courses **[proven: Meta Ad Library, Dec 2026]**. The people who sell the paper method today are the consultants and template sellers. They are our partners, or the thing we replace.

---

## All the paths, ranked

How sure we are that each path works, and how far it reaches into the 663 factories.

| # | Path | Proof | Reach | Cost | When |
| --- | --- | --- | --- | --- | --- |
| 1 | **Contact them at their trigger moment** (letter, import alert, 483, records request, Schedule M) | Strong | All 663 (named contacts) | Low | Now |
| 2 | **Consultants recommend us** (referral share) | Strong | High | Low (share of revenue) | Month 1 |
| 3 | **Teach first:** YouTube and Google answers to their exact questions | Medium–strong | High | Low, slow | Now, pays off in months |
| 4 | **Associations and workshops** (IDMA, BDMA, IPA, Pharmexcil) | Medium | High in clusters | Low–medium | Month 1–3 |
| 5 | **Peer plants in the same cluster** (references, visits) | Medium | Hyderabad + Vizag ~190 | Low | After the first 2–3 plants |
| 6 | **Review sites and AI chat answers** | Medium | Medium | Low | After the first customers |
| 7 | **Software marketplaces** (IndiaMART, Techjockey, Capterra India) | Medium–weak | Medium | Free | Once, now |
| 8 | **Their customers' audits** (generic buyers auditing API makers) | Medium (audits happen), weak (that they push software) | 64% of the group make APIs | Low | Test in calls |
| 9 | **Trade shows** (CPHI India) | Medium | High, once a year | High for a stall, low to walk | Nov 2027 |
| 10 | **Pharma learning sites** (Pharmaguideline sponsored posts) | Medium | QA staff | Low | Cheap test |
| 11 | **A QA head who used an eQMS before joins a small plant** | Weak | Unknown | Low | Track job moves |
| 12 | **Government subsidy** (RPTUAS) | Unconfirmed for software | Plants upgrading for Schedule M | — | Check the scheme rules |
| 13 | **WhatsApp and Telegram QA groups** | Weak | Unknown | Low | Ask in calls |
| 14 | **Meta ads** | Weak: no eQMS vendor advertises in India | — | — | Skip |

---

## Part 1: what pushes them off paper (the triggers)

### T1. An FDA warning letter or import alert → a consultant-led fix

- **FDA itself tells them to get outside help.** FDA recommends a consultant in **181 of 242** CGMP warning letters since Jan 2025, and in **29 of 39** Indian letters **[proven: our reading of every letter, 15 Dec 2026]**.
- **FDA names electronic systems.**
  - Intas (Nov 2023) committed to a consultant-led "data governance and integrity audit". FDA pointed to validated electronic systems as a fix.
  - Intas (Mar 2026): the firm "lacks controls to assure the integrity of electronic batch record data".
  - MMC Healthcare (Sep 2024): FDA asked for "a comprehensive, independent assessment" of computer system security and integrity.
  - Tentamus India (Mar 2026): a qualified consultant must audit every year for at least two years.

  **[confirmed: FDA warning letters, dates as given]**
- **Vague answers get rejected.** Reliance Life Sciences (Aug 2026): the response was inadequate because it lacked "specific timelines and deliverables" **[confirmed: FDA letter, 18 Aug 2026]**.
- **But few fixes are electronic.** Only **4 of 242** letters record a commitment to an electronic system (1 Indian) **[proven]**. The default fix is still more paper, written by the consultant.
- **How often:** about 20 Indian warning letters a year (39 since Jan 2025). 8–11 Indian firms are added to import alert 66-40 each year. 112 Indian firms are on it, 27 of them in our group **[proven]**.

**What we do:** watch FDA's lists every week. Reach the firm and its consultant within days, with a response kit: each observation becomes a CAPA with an owner, a date and the evidence. That gives FDA the "timelines and deliverables" it asks for.

### T2. A remote records request from FDA

- **40 of 242** letters followed a 704(a)(4) records request, and **43** mention records that were refused or delayed **[proven]**.
- A plant on paper has to photocopy, scan and courier binders. A system exports them.

**What we do:** "send FDA what it asks for in minutes". This is already in the build: audit pack v2 adds the records-request package (medbay requirements).

### T3. Surprise inspections: always on

- **87%** of FDA inspections in India were unannounced in FY2026, up from 47% a year earlier **[confirmed: FDA data via RAPS, Nov 2026]**.
- 166 Indian inspections in 2024, 11% classed OAI (official action indicated) **[confirmed]**.

**What we do:** "ready any day". The readiness score and the monthly MD report are already in the design.

### T4. Revised Schedule M: India's own GMP push

- **The deadline passed.** It ended 31 Dec 2025 for MSMEs, with no extension. Risk-based inspections started in January 2026 **[confirmed: Business Standard, 29 Dec 2025]**.
- **Few were ready.** Only ~26% of an estimated 6,500 MSME makers had filed upgrade plans **[confirmed: report of Dec 2025]**.
- **The threat is closure.** "More than 60%" of small and medium makers could shut, out of ~8,500 MSME units **[weak: Outlook Business, 16 Dec 2025, citing ET and "industry executives", no named source]**.
- **Action is real.** Action was taken against 694 of 905 units inspected since 2022 **[confirmed: Health Ministry, Jul 2025]**.
- **Systems now count.** The revised rules cover computerised systems and electronic records, and move from "document based" to "system based" GMP **[confirmed: CliniExperts Schedule M webinar, 7 Nov 2025; IPA session deck]**.

**What we do:** a Schedule M template set and gap checklist next to the FDA one. The checklist is already planned (medbay requirements).

### T5. A customer audit (mainly for API makers)

- **Customers must audit their API suppliers.** "An audit … should be an integral part of the Supplier Qualification Procedure" **[confirmed: APIC best-practice guide for managing API suppliers, v2, Mar 2024]**.
- **The quality agreement sets the bar.** The APIC quality-agreement template defines data integrity as alignment with ALCOA **[confirmed: APIC template, Dec 2025]**. Quality agreements are "an opportunity to define … responsibilities related to data integrity" **[confirmed: Contract Pharma, Jun 2018]**.
- **Contract work is common.** 45 of 242 letters mention contract manufacturing **[proven]**.
- **64%** of our group make only APIs, so they sell to generic makers who audit them **[proven]**.
- **Not known:** whether customers push suppliers to use software, rather than just good records **[assumption: ask in every call]**.

**What we do (proposal):** a customer-audit pack: supplier questionnaire answers, the audit trail export and training records in one bundle.

### T6. Growth: a first US filing, a new FDA registration, a big new customer

- "Get by with a paper based … until you have a product that is making the company $$" **[proven: Reddit, Dec 2026]**.
- New entries appear on FDA's register every month **[proven]**.

**What we do:** a setup package for newly registered plants.

### T7. Not enough people

- Naukri shows **2,174** "QA executive pharma" jobs but only **58** asking for eQMS skills **[proven: Naukri scan, Dec 2026]**. Teams are short of staff, mostly on paper, and always training newcomers.
- 57% of pharma staff saw work pressure that can lead to incomplete documentation **[weak: EY survey, 2015, old]**.

**What we do:** "spend on a tool, not on more paper-pushers". A QA executive costs more a year than our price.

### T8. The owner wants to "go digital"

- More than 88% of Indian pharma firms have started digital QA/QC projects **[confirmed: Archimedis, Mar 2026]**.
- 89% still rely on spreadsheets for critical operations **[confirmed: Vector, Sep 2025, large firms]**.

**What we do:** show that we go live in days and that people actually use it. The usage report answers the "we bought a tool nobody used" fear.

---

## Part 2: where they hear about a tool (the channels)

### C1. Consultants: the strongest channel

- **FDA sends them to consultants** (T1: 181 of 242 letters).
- **eQMS vendors pay consultants for referrals** **[confirmed: vendor partner pages, 2025–26]**:
  - Qualio pays a 20% referral fee;
  - QT9 pays 5% of the first-year licence;
  - SimplerQMS has non-exclusive consultant partners (for example Cenpharma);
  - ZenQMS works with USDM;
  - Greenlight Guru has a partner network. One partner, Rook Quality Systems, grew 15× in six years.
- **Indian consultants already teach this market.** The Pharmadocx Consultants Schedule M video has 13,159 views (Jan 2024) **[proven: YouTube run]**. CliniExperts ran a free Schedule M webinar (Nov 2025) **[confirmed]**.
- **Consultants also sell the paper method:** SOP and GMP template kits sell for $197–$1,599 abroad **[confirmed: Gumroad and Payhip listings, undated]**. In India, GMP licence consultants advertise on Meta **[proven]**.

**What we do:** a referral share (Qualio's 20% is the market mark). Consultants already get a free read-only role, with a remediation plan from version 2 (medbay requirements). Their fixes then "stick after they leave".

### C2. Teaching content: YouTube

- **QA staff learn on YouTube, in Hindi and English** **[proven: YouTube run, Dec 2026]**:
  - "Data integrity & ALCOA+ in pharma in hindi" (love 4 Pharma): **2,25,313** views (2020);
  - deviation management: 77,135 views;
  - Schedule M explainers: IDMA workshop 13,979; love 4 Pharma 14,175; Pharmadocx 13,159; Easy Quality Learning 10,487.
- **Vendor demos get far fewer views:**
  - MasterControl's document-control demo: 15,993;
  - AmpleLogic's AI eQMS demo: 676 (Oct 2025);
  - Qualio's "why a quality director chose Qualio from 6 different eQMS demos": 471;
  - a small Indian seller (Royal Quality Pillars) put a phone number in its demo title: 413.

**What it means:** teaching gets 10–300× the views of a demo. QA people find tools through the person who taught them, not through the vendor's demo.

**What we do:** short videos on how FDA reads your CAPA, what a 483 on records looks like, and Schedule M computerised systems. Then show the fix inside SureBatch.

### C3. Google search: their exact questions, and no paid competition

- **What they type** (autocomplete and "People also ask") **[proven: Google run, Dec 2026]**:
  - "qms software cost per month";
  - "how much does qms software cost";
  - "best eQMS software for the pharmaceutical industry";
  - "which software is FDA 21 CFR Part 11 compliant";
  - "what is the best free QMS software";
  - "document control software for small business";
  - "21 cfr part 11 compliant document control checklist";
  - "top 10 qms software".
- **Nobody pays for these searches in India.** Google India showed no sponsored ads for eQMS queries **[proven: 14 Dec 2026]**.
- **Search ranks second as a source.** For Indian buyers, Google/search is a key source (42%), next to customer reviews (45%) and review websites (41%) **[confirmed: Capterra India Tech Trends survey, May 2025, 350 Indian decision-makers, not only small firms]**.
- **Indian vendors hide prices.** Caliber, AmpleLogic and Perl ERP are quote-only or "Get Latest Price" **[confirmed: Capterra, Software Advice and IndiaMART listings]**. GMPPro is the exception at ₹25,000 per user per year.

**What we do (proposal):** a public price page and pages that answer each question above. Small Google ads on the cost and Part 11 queries cost little while nobody bids.

### C4. Associations, the regulator's workshops, quality forums

- **IDMA:** its revised Schedule M workshop video has 13,979 views (Sep 2023) **[proven]**.
- **IPA:**
  - The IPA Quality Forum (since 2015) works on peer learning and best-practice guides, including digital data management and 21 CFR Part 11.
  - Its 11th Global Pharmaceutical Quality Summit (Feb 2026) put digitalisation and data integrity at the centre.
  - It runs an Advanced GMP Workshop.

  **[confirmed: IPA and BioSpectrum, 2026]**
- **Others:** BDMA (Hyderabad), Pharmexcil (export council) and state associations hold Schedule M sessions **[assumption: confirm the calendars]**.

**What we do:** offer talks ("what the 39 Indian warning letters say"), not stalls. One talk puts us in front of many QA heads in one cluster.

### C5. Peer plants and references

- **Reviews come first in India.** 45% of Indian decision-makers say customer reviews influence their shortlist most (global 40%) **[confirmed: Capterra India, May 2025]**.
- **Buying is a group decision.** 89% of Indian companies have buying committees **[confirmed: G2 India buyer study, 2022, old]**.
- **Vendors sell on customer names.** AmpleLogic lists Granules, Gland Pharma, Dr. Reddy's and others **[confirmed: vendor and review sites, undated]**.
- **QA heads in a cluster know each other** **[assumption]**.

**What we do:** win 2–3 plants in one cluster first (Hyderabad belt or Vizag). Ask each to take one call or visit from a peer.

### C6. Review sites and AI chat answers

- **Review sites and AI search are top sources** **[confirmed: G2 buyer behaviour report 2025, n=1,169; G2 2026 report]**:
  - enterprise buyers: review sites 56%, AI search 55%;
  - small-business buyers: 38% and 35%;
  - in 2026, 51% start research with an AI chatbot, up from 29%.
- **Our competitors are already listed.** AmpleLogic has a G2 profile; Caliber is on Capterra India **[confirmed]**.

**What we do (proposal):** ask each design-partner plant for a review after 60 days of use. Publish plain pages on Part 11, Schedule M and pricing that AI answers can quote.

### C7. Software marketplaces

- **Indian eQMS sellers list on IndiaMART.** AmpleLogic does. So does Perl ERP, with "Pharmaceutical eQMS Software QC/QA Management with CAPA", priced as "Get Latest Price" **[confirmed: IndiaMART listings, undated]**.
- IndiaMART groups pharma software from below ₹10,000 to above ₹65,000 **[confirmed]**.
- **Owners shop there.** Factory owners already buy machines and services on IndiaMART **[assumption]**.

**What we do:** list on IndiaMART, Techjockey, Capterra India and SoftwareSuggest once, with the price shown.

### C8. Trade shows and vendor events

- **CPHI & PMEC India 2025:** 37,148 visitors and 2,000+ exhibitors. From 2026 the shows split: CPHI at Dwarka, PMEC at Greater Noida **[confirmed: CPHI post-show report]**.
- **eQMS vendors use the CPHI marketplace.** Piton Systems lists Catalyst eQMS and eBMR there, and AmpleLogic lists its QMS **[confirmed: CPHI Online]**.
- **Caliber runs its own user meet:** Caliber Commune 2026, India edition **[confirmed: Pharma Focus Asia, 2026]**.

**What we do:** walk the API halls in Nov 2027 with the FDA brief. Hold off on a stall until there are references.

### C9. Pharma learning sites

- **Pharmaguideline traffic estimates vary:**
  - Semrush: ~150,000 visits (Aug 2025), 49.6% from Google;
  - the site's own claim: 4,50,000+ monthly visitors;
  - India is its largest country (41.5%).

  **[confirmed: Semrush, Sep 2025; rankchart; site's own page, self-reported]**
- It sells sponsored posts.

**What we do:** one sponsored post (for example "how to answer a 483 on records") as a cheap test. Measure readiness-check sign-ups from it.

### C10. A QA head who used a system before

- **Past experience counts more.** Previous experience with a tool "ranks 31% higher" with risk-averse buyers.
- **But the tool rarely follows the person.** "91% of previous champions don't return" to the same vendor after moving.

  **[weak: UserGems blog citing SkillSurvey, 2023, vendor data]**
- **The people exist.** QA staff with eQMS experience are mostly at big firms using Caliber or AmpleLogic. Naukri has only 58 eQMS-skill jobs **[proven]**.
- **They move to small plants** **[assumption]**.

**What we do:** watch LinkedIn for new QA heads at our 663 plants. A new QA head wants a quick win in the first 90 days **[assumption]**.

### C11. WhatsApp and Telegram groups

- We found only a Pharmatutor WhatsApp jobs channel (~527 followers) and course-selling Telegram channels **[confirmed: search, Dec 2026]**.
- QA groups surely exist, but they are private **[assumption]**.

**What we do:** ask in every call which groups they are in. Share the FDA brief there only if invited.

### C12. Government subsidy (RPTUAS)

- **The scheme pays part of Schedule M upgrades:** 20%, 15% or 10% by turnover band, up to ~₹2 Cr.
- **What it covers:** HVAC, utilities and labs. A corrigendum added production equipment and consultancy/certification costs.

  **[confirmed: PIB-based coverage, 2025]**
- **Whether software counts is not confirmed.**

**What we do:** read the scheme guidelines. If software or digital systems qualify, this is a strong closing line.

### C13. Meta ads: skip

- No big eQMS vendor runs a single Meta ad. Only one challenger (Matrix One) does, in the US and UK. In India there are none **[proven: Meta Ad Library, Dec 2026]**.

---

## Part 3: what stops them, and what removes each block

| Block | Proof | What removes it |
| --- | --- | --- |
| Cost | 36% top barrier **[confirmed: Grand Avenue, Jan 2026]**; "Qualio no quoted me for being too small" **[proven: Reddit]** | Published per-factory price, unlimited floor users, monthly billing |
| Time to go live | 26% top barrier **[confirmed: Grand Avenue]** | Import the SOP folder, ~60 templates, live in days (in design) |
| "Our last software project failed" | 7 of 10 projects fail; ~3/4 scrapped a tool **[confirmed: Vector, Sep 2025]** | Start with one module (Docs), show usage per role every month (in design) |
| The floor loves paper | Paper named 43 times on Reddit **[proven]** | Controlled paper copies with QR; Indian API labels have carried QR codes since 1 Jan 2023 **[confirmed: Drugs Rules amendment]** |
| Validation effort | "going from one system to another is always painful not to mention the validation effort" **[proven: Reddit]** | Validation pack included (in design) |
| "Will the inspector accept it?" | Only 8 of 242 letters mention computerized systems, and 16 mention audit trails **[proven]** | Part 11 / Annex 11 mapping in the pack; audit trail on by default |
| No trust in a new, small vendor | Reviews are the top source in India (45%) **[confirmed]** | Cluster references, consultant backing, data in India, easy export |

---

## Part 4: the path we build, step by step

1. **See the trigger.** Track FDA's warning letters, import alert 66-40, the register and Schedule M news every week (T1–T6).
2. **Give something useful first.** The FDA brief, a free readiness check (20 questions) or a letter-to-CAPA map. Send it to the QA head, and to the consultant when there is one (C1).
3. **Be easy to find when they look.** Their exact Google questions, YouTube teaching, marketplace listings with the price, and an association talk in their cluster (C2–C4, C7).
4. **Call.** Use the call guide in [outreach/messages.md](outreach/messages.md). Find the trigger, who decides, who audits them and which groups they are in.
5. **Small first step.** Docs only, live in days. Design-partner price for the first 5 plants ([pharma-eqms-product.md §7](pharma-eqms-product.md)).
6. **Prove use.** Send the monthly usage and readiness report to the MD.
7. **Turn the plant into a channel.** A review after 60 days, a peer visit in the cluster, and the plant's consultant joins the referral programme.

---

## Part 5: what this means for the product

**Already in the build (medbay docs):**

- audit pack;
- records-request package (version 2);
- readiness score;
- monthly MD report;
- import, live in days;
- validation pack;
- QR-controlled paper copies;
- a free consultant role, with a remediation plan from version 2.

**New, proposed, not decided yet:**

1. **Consultant workspace.** One login across all of a consultant's client plants, plus referral tracking (around 20% of the first year, the Qualio mark).
2. **Free public readiness check** before sign-up. It is the step-2 gift and the thing to share on WhatsApp, LinkedIn and Pharmaguideline.
3. **Customer-audit pack.** Supplier-questionnaire answers plus audit trail and training exports, for API makers audited by their customers (T5).
4. **Public price page**, since Indian rivals are quote-only.
5. **Review request** at day 60, to G2 and Capterra.

If we accept them, they go into medbay `docs/requirements.md` and `docs/decisions.md`.

---

## Part 6: what we still don't know (ask in the calls)

1. Who told them about the last software they bought (consultant, peer, Google, a vendor visit)?
2. Do their customers' auditors ask about electronic systems, or only about records?
3. Did their consultant ever recommend a tool? Which one?
4. Which WhatsApp or Telegram groups, associations and events do the QA head and MD use?
5. Did a new QA head ever bring in a system?
6. Did they apply for RPTUAS, and would it cover software?

---

## Sources

Our data (collected Dec 2026, raw files in `analyses/`, not committed):

- [analyses/pharma-leads/README.md](../analyses/pharma-leads/README.md): 242 CGMP warning letters since 1 Jan 2025 (read 15 Dec 2026). Counts for consultants, records requests, contract manufacturing, electronic commitments and computer systems are from our reading of the full letter text.
- [analyses/pharma-manufacturers/](../analyses/pharma-manufacturers/): Meta Ad Library, YouTube, Google search, Reddit.
- [analyses/wtp-scan/wtp-scan.md](../analyses/wtp-scan/wtp-scan.md): Naukri job counts.

Published (date of the source):

- FDA warning letters: [Intas, 21 Nov 2023](https://fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/intas-pharmaceuticals-limited-662868-11212023); [Intas, 30 Mar 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/intas-pharmaceuticals-limited-721151-03302026); [MMC Healthcare, 24 Sep 2024](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/mmc-healthcare-ltd-684644-09242024); [Tentamus India, 3 Mar 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/tentamus-india-private-limited-720463-03032026); [Reliance Life Sciences, 18 Aug 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/reliance-life-sciences-private-limited-730801-08182026).
- Schedule M: [Business Standard, 29 Dec 2025](https://www.business-standard.com/industry/news/schedule-m-extension-for-msme-pharma-firms-unlikely-125122901058_1.html); [Outlook Business, 16 Dec 2025](https://www.outlookbusiness.com/corporate/over-60-per-cent-of-small-pharma-units-may-face-closure-over-new-compliance-norms); [YourStory, undated](https://yourstory.com/smbstory/msme-drumsme-drugmakers-under-dcgi-lens-over-compliance).
- Digital adoption in Indian pharma: [Archimedis report via Pharma Industrial India, 6 Mar 2026](https://www.pharmaindustrial-india.com/news/archimedis-digital-report-finds-indian-pharma-accelerating-digital-transformation-of-quality-systems); [European Pharmaceutical Review, 15 Jan 2026](https://www.europeanpharmaceuticalreview.com/news/automation-joins-ai-and-cybersecurity-as-digital-priorities-for-indian-pharma/270281.article); [Vector study via BioSpectrum, 24 Sep 2025](https://biospectrumindia.com/news/16/26726/seven-of-ten-indian-pharma-digital-projects-fail-to-deliver-vector-study.html).
- Customer audits: [APIC best-practice guide for API suppliers, v2, Mar 2024](https://www.gmp-compliance.org/files/guidemgr/Best-practices-guide-for-managing-suppliers-of-API-manufacturers-Version-2-March-2024.pdf); [APIC quality-agreement template, Dec 2025](https://apic.cefic.org/wp-content/uploads/2025/12/Q-Agreement_template-APIC-for-RSMs-final-version.pdf); [Contract Pharma, Jun 2018](https://www.contractpharma.com/issues/2018-06-01/view_columns/putting-data-integrity-in-quality-agreements/?widget=listSection).
- Buyer research: [Capterra India, software purchasing process 2025](https://capterra.in/blog/7613/software-purchasing-process-2025); [ThePrint/PTI on the Capterra survey, 2025](https://theprint.in/ani-press-releases/software-spending-surges-for-indian-businesses-in-2025-driven-by-rapid-technological-advancements-says-capterra-study/2480733); [G2 India buyer study, 2022](https://research.g2.com/india-buyer-behavior-study); [G2 2026 buyer behaviour report](https://www.g2.com/research/2026-buyer-behavior-report); [UserGems on risk-averse buyers, vendor blog](https://www.usergems.com/blog/how-to-sell-to-risk-averse-b2b-buyers).
- Channels:
  - associations and events: [IPA Quality Forum](https://www.ipa-india.org/quality); [IPA quality summit via BioSpectrum, 2026](https://biospectrumindia.com/news/73/27390/ipas-11th-global-pharmaceutical-quality-summit-2026-reinforces-quality-as-foundation-of-innovation-and-global-trust.html); [CPHI India show highlights](https://www.cphi.com/india/show-highlights/); [Caliber Commune 2026](https://www.pharmafocusasia.com/index.php/pressreleases/caliber-commune-2026-india-edition-brings-pharma-leaders);
  - marketplace listings: [Piton Systems on CPHI Online](https://www.cphi-online.com/company/piton-systems-pvt-ltd/); [AmpleLogic on CPHI Online](https://www.cphi-online.com/product/amplelogic-quality-management-system-software/); [IndiaMART: Perl ERP eQMS](https://m.indiamart.com/proddetail/pharmaceutical-eqms-software-qc-qa-management-with-capa-2853412946333.html); [IndiaMART: AmpleLogic](https://m.indiamart.com/ample-logic/); [IndiaMART pharma software category](https://m.indiamart.com/impcat/pharmaceutical-industry-software.html); [Caliber QAMS on Software Advice](https://www.softwareadvice.co.uk/software/472911/Caliber-QAMS);
  - Pharmaguideline traffic: [Semrush](https://cw.semrush.com/website/pharmaguideline.com/overview); [rankchart](https://rankchart.org/site/pharmaguideline.com/); [Pharmaguideline sponsored posts](https://www.pharmaguideline.com/p/sponsored-posts.html);
  - template kits: [Grozzy SOP kit](https://grozzy.gumroad.com/l/hphtg); [Payhip GMP kit](https://payhip.com/b/lPyFq).
- Gathered earlier in this research (Dec 2026, see the [persona](pharma-persona.md) and [target-group](pharma-target-group.md) docs):
  - FDA India inspection data (RAPS, Nov 2026);
  - the Grand Avenue eQMS survey (Jan 2026, n=269);
  - the Sparta survey (2010);
  - G2's 2025 buyer report;
  - vendor partner programmes (Qualio, QT9, SimplerQMS, Greenlight Guru, ZenQMS);
  - RPTUAS coverage (visionias, pharmabiz, getmyca, MSME Maharashtra);
  - the CliniExperts Schedule M webinar (7 Nov 2025);
  - the QR-on-API-label rule (1 Jan 2023).
