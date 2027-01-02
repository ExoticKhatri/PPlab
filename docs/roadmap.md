# Roadmap: from goal to first customers

Where the search for our business stands, what we have learned, and what comes next. Written 26 Nov 2026, updated 17 Dec 2026. The detailed method lives in [product-degrees.md](product-degrees.md) (the selection guide and change log); this file is the map.

```text
Step 1  Goal and rules ............................ done
Step 2  Strategy: paid-for, worldwide wedge → degree 1  done
Step 3  Pick the industry and the wedge ........... done (15 Dec): pharma GMP eQMS
Step 4  Know the market: who to sell to, price,
        how to reach them ......................... done (17 Dec)
Step 5  Build and sell together ................... IN PROGRESS (from 17 Dec)
Step 6+ Not known yet
```

Also shown in pplab's Roadmap tab (`app/_components/roadmap/roadmap-data.ts`); update both together.

---

## Step 1. Goal and rules (done)

- **Goal:** ₹50 Cr of revenue per year (≈ ₹4.17 Cr a month), from a stable business. See [the target](product-degrees.md#1-the-target) for the customer math.
- **Form:** a SaaS product, sold as a recurring subscription.
- **Worldwide from the wedge:** the first product must already be a job that customers in many countries do and pay for. India can be where we start, but the wedge cannot be India-only.
- **Customers:** high-paying business groups only. A cheap ticket needs a huge share of the market (₹5,000/month needs 8,334 customers).
- **Working rules:** research before building; no money spent until a test justifies it; personal data (phones, emails) never committed; no captchas bypassed; every change committed and pushed.

## Step 2. Strategy (done)

Three core rules (14 Dec 2026):

1. **Expandable to ₹50 Cr a year:** the wedge must grow into a product big enough for the target.
2. **The wedge is a job customers already pay for, and products for it exist.** Not a problem we found plus a service we invented.
3. **The wedge is not India-exclusive:** the same job is done and paid for in many countries. A wedge tied to one country's regulator (RERA, RBI, GST) fails, even if the later system could travel.

Then expand into the **degree-1 product**, the system the business runs on, and sell both worldwide. Before testing, an idea must pass **four gates**: paid for today, ₹50 Cr math, leads to degree 1, wedge works worldwide. See [the selection rules](product-degrees.md#4-selection-rules).

## Step 3. Pick the industry and the wedge (done, 15 Dec 2026)

**Chosen:** a lightweight quality-records system (eQMS) for small drug, API and supplement factories, sold foreign-first from $600 a month per factory (≥ ₹50,000 per client), growing into the factory's quality-and-production system. Indian factories that export to the US count as foreign customers. Details: [product document](pharma-eqms-product.md), [idea page](../app/_components/idea-detail/ph-gmp.ts), [group analysis](../analyses/pharma-manufacturers/README.md).

Why it passed all three rules:
- **Paid for today:** Qualio from $25,000/year, Greenlight Guru from $12,000, SimplerQMS from $17,500; MasterControl and QT9 have 1,200+ customers each.
- **₹50 Cr:** ~420 factories at an average $1,200/month, about 1.8% of ~23,500 drug and API plants. FDA's register lists 7,197 drug and API sites in 80 countries; 90% of the companies have one factory.
- **Degree 1 proven:** MasterControl went from QMS to batch records (2019) and equipment (Qualer, 2025).
- **Worldwide:** the same GMP rules apply under FDA, EU, WHO and India; FDA's CGMP warning letters to drug makers rose from 27 (2021) to 118 (2026).

The history of how we got here follows.

### What we did

1. **Researched 12 business groups** with the collectors (Meta ads, Play Store, YouTube, Google, Trends, Reddit, Maps, competitor prices): `analyses/<group>/README.md`.
2. **Ranked 33 ideas** on the Ideas tab: ticket, group size, competitors, build and marketing difficulty.
3. **Added a "pays alone" test** (Nov 2026): does anyone already pay a service or a tool for exactly this task? It is now 25% of the score (`analyses/wtp-scan/`).
4. **Deep dives** on the top ideas, each with sourced facts (`/ideas/<id>` pages): MSME receivables, real estate milestone desk, exporters' compliance desk, college admissions CRM, college accreditation desk.
5. **First outreach test: MSME receivables.** 25 factories emailed, no replies; the idea was dropped on 6 Nov.
6. **Real estate milestone desk chosen to test next, then found too small (7 Dec):** We decided the developer is the customer and the CA is a partner (free seat, referral fee); mapped the developer's workflows ([workflow-research.md](../analyses/rera-leads/workflow-research.md)); built lead tools from MahaRERA's public data; wrote a [call guide](../analyses/rera-leads/call-guide.md) around each project's lapse date. The ₹50 Cr check then showed it tops out around ₹25–30 Cr.
7. **Small lenders researched (7–9 Dec):** NBFCs and urban co-op banks; 466 RBI penalty notices collected; offer, workflow and tools mapped on the [idea page](../app/_components/idea-detail/small-lenders.ts).
8. **Method changed (12 Dec, tightened 14 Dec):** our small-lender "compliance desk" rested on proven fines but an invented service. New rule: the wedge must be a job they already pay for; the guide gained four gates and a "map what they already pay for" step. On 14 Dec the global gate was tightened to the wedge itself, and small lenders was parked because its KYC / RBI wedge is India-only.
9. **Pharma GMP chosen (14 Dec):** deep dive on a lightweight quality system (eQMS) for small drug, API and supplement plants, on the [idea page](../app/_components/idea-detail/ph-gmp.ts): the wedge, the problem, what they use today, other tools, the 1st-degree product (QMS + batch records + equipment, as MasterControl did) and the revenue math (~200–500 plants for ₹50 Cr).

### Where each idea stands

| Idea | Status | Why |
| --- | --- | --- |
| Pharma & supplement GMP (eQMS → plant system) | **Researching (14 Dec)** | Passes all three rules on public proof: standalone eQMS products have 250–1,000+ paying customers; same GMP rules worldwide; MasterControl grew from QMS into batch records and equipment. ₹50 Cr needs ~200–500 plants. Risks: many competitors, validation work |
| Small lenders (NBFCs, co-op banks) | **Parked (14 Dec)**: the wedge is India-only. | RBI fined 367 small lenders in 2025–26 (36% for KYC). Wedge candidate moved to **KYC cleanup and upload**, which lenders already buy from vendors; ₹50 Cr reachable as their loan system (~420 lenders at ₹1 lakh/month); same lender types abroad (Indonesia, Nigeria, Kenya). Risk: NUCFDC's shared platform for co-op banks |
| Real estate milestone desk (RERA + demand letters) | **Below target** | **Hard to make ₹50 Cr a year from this idea and this group (7 Dec 2026):** subscription tops out ~₹25–30 Cr; ₹50 Cr needs ~1,800 paying developers plus home-loan referrals, while the best-funded rival (Sell.Do) adds ~40 developers a year. Still the best-validated wedge (paid alone, public trigger) |
| Exporters' compliance desk | Backup | Paid alone (refund consultants, ₹6,999+/month services); new 9-month rule; no public list of who's struggling |
| College admissions CRM | Strong but crowded | Colleges pay ₹9.8 lakh/yr to Meritto; needs a sharp angle (small colleges) |
| MSME receivables (45-day rule) | **Dropped** | No replies to 25 emails; nobody pays for this alone |
| College accreditation desk | Parked | Accreditation is voluntary; 9 competitors |

### What we learned (the important part)

1. **Pain is not the same as payment.** The loudest pain (MSME delayed payments) had the weakest proof that anyone pays for a fix alone. The better test: someone already pays a person or a tool for exactly this task.
2. **No ads doesn't mean an open market.** Business software in India sells through Google, CAs, field sales and word of mouth, not Meta.
3. **Research can't validate an idea.** It can narrow the choice; only conversations and payment can validate it.
4. **Reaching the right person is the real bottleneck.** Generic and sales inboxes ignore us; the decision-maker or the person who does the work must get the message.
5. **Separate the payer, the user and the channel.** For real estate: the developer pays, the CA uses a seat and refers clients.
6. **Public lists go stale; deadlines don't.** MahaRERA's "lapsed" lists were years old, while live completion dates give an exact, current reason to call.
7. **A specific fact beats a pitch.** "Your project lapses on 30 Nov" earns a conversation; "we built software" doesn't.
8. **Check the ₹50 Cr math early.** An idea can pass every validation test and still be too small (real estate, Dec 2026).
9. **Enter through a job they already pay for.** A proven pain plus an invented service is still a guess (small lenders, Dec 2026). First ask "what do you pay outsiders for today?", then pick the wedge from the answers.
10. **The wedge itself must work worldwide.** Compliance wedges tied to one regulator (RBI, RERA, GST) don't travel, so they fail even when the later system could (small lenders, Dec 2026).

## The blocker: validating before there is a product

Validation feels impossible because we try to sell software that doesn't exist to people who don't know us. The way through is to **sell the outcome first and deliver it by hand**, climbing a ladder where each rung costs a little more of the customer's commitment:

| Rung | What we do | Proof it gives | Cost to us |
| --- | --- | --- | --- |
| 0. Public evidence | Collectors, deep dives, "pays alone" scan | People pay for this somewhere | Done |
| 1. Conversations | 10 calls opened with a fact about *their* business | The pain is real for these people, in their words | Time |
| 2. Give first | A free, specific artefact (e.g. a one-page diagnosis of their project) | They engage and reply | A few hours |
| 3. Concierge | Do the job manually for 1–3 customers (we file, chase, prepare) | They let us do the work | Days |
| 4. Payment | A paid pilot, deposit or signed order for the next job | They pay: **validated** | — |
| 5. Build | Software that automates what we did by hand | — | Weeks |

Rules that keep it moving:

- **Timebox each idea to 2 weeks** of rungs 1–4. Run at most two ideas at once.
- **Decide on numbers set in advance:** e.g. 10 conversations → at least 3 want the free artefact → at least 1 agrees to pay. Fewer means drop or change the angle.
- **Concierge first, code later.** Doing the work by hand tells us exactly what to build and gives the first customers before the product exists.

## How to choose the wedge to test (getting unstuck)

The first four are gates (must pass); the last two make the test fast:

1. **Paid for today:** someone already pays a vendor, consultant or staff member for exactly this job.
2. **₹50 Cr math:** customers needed after expansion are under ~5% of the group.
3. **Leads to degree 1:** the wedge leads into the system the customer runs on.
4. **Wedge works worldwide:** the wedge job is done and paid for in many countries, not tied to one country's regulator.
5. **Public trigger:** we can find who has the problem *now* and name the right person.
6. **Deliverable by hand:** we can do the first jobs ourselves, without software.

| Idea | 1. Paid today | 2. ₹50 Cr | 3. Degree 1 | 4. Worldwide wedge | 5. Trigger | 6. By hand |
| --- | --- | --- | --- | --- | --- | --- |
| Pharma & nutraceutical GMP desk | Yes (eQMS: MasterControl, Qualio, SimplerQMS from $17,500/yr) | Yes (~0.7% of ~60K plants worldwide) | Yes (batch records, plant system) | Yes (GMP rules everywhere: FDA, EU, WHO, Schedule M) | Yes (FDA warning letters, Schedule M deadline) | Weak |
| Freight forwarders: client status and charges portal | Yes (CargoWise, Magaya, Shipthis) | Yes worldwide (India alone too small) | Yes (forwarding system) | Yes | Weak | Weak |
| Small lenders: KYC cleanup → loan system | Yes | Yes | Yes | **No** (RBI / CKYC only) | Yes | Weak |
| Real estate milestone desk | Yes | **No** | Yes | **No** (RERA only) | Yes | Yes |
| Exporters' compliance desk | Yes | Weak | Yes | **No** (Indian schemes) | Weak | Yes |
| College admissions CRM | Yes | Weak | Yes | Weak | Weak | Weak |

Pharma GMP and freight forwarders pass the four gates on our earlier research; both need a deep dive. Every India-compliance wedge fails gate 4.

## Step 4. Know the market (done, 15–17 Dec 2026)

**Outcome:**

- First group: 663 small Indian FDA-registered drug and API exporters ([pharma-first-group.md](pharma-first-group.md), [pharma-target-group.md](pharma-target-group.md)).
- Price: ask ₹50,000 a month; fallback ₹30,000 on a 3-year ramp.
- People and fears mapped ([pharma-persona.md](pharma-persona.md)).
- Outreach kit and first 50 leads ready ([outreach/](outreach/)).
- Demand is proven (Caliber ~₹83 Cr, AmpleLogic ~₹55 Cr), so we stop validating and build. The ₹50k question is answered by selling.
- Unfinished tasks below (advisor, trials, calls) continue in step 5.

Before designing anything: learn how a factory's quality team works today, how existing products work and how they are sold, build the lists of people to reach, and talk to them. The main obstacle to beat: factories stay on paper until something forces them to change.

"Research" = work Claude can do from public sources; "you" = needs a person.

### 4.1 Get a GMP quality advisor (you)
- [ ] Find an ex-QA head from an Indian factory that exports to the US, ideally with FDA inspection experience (LinkedIn, consultants).
- [ ] Agree terms: small equity or a monthly fee for a few hours a week.

### 4.2 How factories' quality teams work today
- [x] Pains and tools from public data: ads, Reddit, YouTube, Google, Maps, job sites (14 Dec run). *(research)*
- [x] 242 CGMP warning letters since 2025 read: 76% cite a rule our first product covers (records 44%, quality-unit procedures 43%, written procedures 33%, investigations 29%) ([leads summary](../analyses/pharma-leads/README.md)). *(research)*
- [ ] Map each workflow end to end: document lifecycle, deviation → CAPA, change control, training, batch-record review, inspection prep; roles (QA head, QA executive, IPQA, production, plant head). *(research)*
- [ ] Check the maps with the advisor and in the calls; note who decides and who pays. *(together)*

### 4.3 How competitors' products work
- [x] Published prices for 15 vendors. *(research)*
- [ ] Read help centers, user guides and demo videos of Qualio, SimplerQMS, Greenlight Guru, Scilife, ZenQMS, MasterControl, Matrix One; free templates from OpenRegulatory. *(research)*
- [ ] Sign up for free trials (SimplerQMS, Scilife, QT9, Effivity) and book 2–3 vendor demos as a buyer. *(you)*
- [ ] Write the teardown: feature table per module, step-by-step document and CAPA flows per product, what users like and hate. *(research)*

### 4.4 How competitors sell
- [x] Meta: none of the big vendors advertise; Matrix One is the only eQMS ad. *(research)*
- [x] Sales model from pricing pages: demo-led, annual contracts, a few free trials. *(research)*
- [ ] Map their channels: Google search ads and SEO pages, review sites (G2, Capterra), webinars, trade shows, consultant partners, content (templates, YouTube). *(research)*

### 4.5 Find the people
- [x] **First group chosen (16 Dec):** small and mid Indian FDA-registered drug and API exporters, ~630 factories, $600/month. Scored against US drug makers, US supplement makers, China and EU. See [pharma-first-group.md](pharma-first-group.md). *(research)*
- [x] 873 Indian factories registered with FDA (541 single-factory, 559 make APIs). *(research)*
- [x] 242 factories with CGMP warning letters since Jan 2025: US 119 (18 supplement), India 39, China 37, 22 other countries. *(research)*
- [ ] FDA inspection results and new FDA registrations as further trigger lists. *(research)*
- [ ] GMP consultants who handle warning-letter responses and audit prep (partner list). *(research)*
- [ ] Name the QA head or plant head at the first 50 factories. *(you)*

Contact details stay in `analyses/pharma-leads/raw/` (not committed).

### 4.6 Reach out and learn
- [x] Call script: 6 no-pitch questions ([product document](pharma-eqms-product.md), section 10). *(research)*
- [ ] Free inspection-readiness report as the reason to talk (give first). *(research)*
- [ ] Messages for LinkedIn, email and phone, opened with a fact about their factory. *(research)*
- [ ] 10 calls: Indian export factories first, then recent warning-letter recipients abroad. *(you)*
- [ ] Score the calls against the gate; decide go, change or stop. *(together)*

### Gate to step 5 (design and build)
- 6 of 10 calls describe the pain (outdated documents, CAPA, training records) in their own words;
- 3 would pay $600/month or take a paid pilot;
- 1 GMP consultant agrees to refer clients.

If most say "paper works fine" or nobody pays more than ~$100/month: change the offer or stop.

---

## Step 5. Build and sell together (in progress, from 17 Dec 2026)

Build version 1 in 6 weeks while selling to QA heads and learning from the people who will use it.

- **Design:** [pharma-eqms-design.md](pharma-eqms-design.md).
- **Build repo (from 18 Dec):** the product is named **SureBatch** and is built in a separate monorepo (`C:\mislenious\medbay\surebatch`). Its `docs/` folder (product, customers, glossary, requirements, compliance, architecture, build plan, decisions) is now the source of truth for building; pplab keeps research and sales.
- **Version 1 ("Docs", ₹25k):** document control, controlled paper copies with QR and reconciliation, training, audit trail and Part 11 e-signatures, import, audit pack.
- **Version 2 ("Core", ₹50k, target week 14):** deviations and CAPA, change control, readiness score, monthly report to the MD.

**Who tells us what:**

- Regulations decide what must be true.
- Buyers (QA head, MD) decide which problem we solve first and what they pay.
- Users (QA executives, IPQA, operators) decide how the screens work.

### 5.0 Start here: demo first (from 2 Jan 2027)

**The question:** find a factory before building (right direction, hard to start), or build first and then pitch (easy to start, may be the wrong product)?

**The answer: neither. Build a small clickable demo, show it to QA people, and build only what they confirm.**

- A factory does not have to trust an idea. It can see one.
- A wrong demo costs days. A wrong product costs months.
- QA staff are easier to reach than factory owners, and they know the daily problems. Start with them; they lead to the factory.

**The demo:** one story with invented data. An SOP changes → numbered QR copies are issued → an old copy is scanned and shows SUPERSEDED → the missing copy is found. No real login, database or settings.

| By | Build | People | Move on when |
| --- | --- | --- | --- |
| **16 Jan** | Clickable demo of the one story | Talk to 3 QA / IPQA people about how they work, before showing anything | Demo works on a phone and a laptop |
| **30 Jan** | Fix the demo after each talk | 10 QA people in total have talked to us and seen it | 6 of 10 describe the lost or outdated copy problem before we mention it |
| **13 Feb** | Build the real version of the confirmed flow | Ask the interested ones for a small trial: one department, 30 days, beside their paper | 1 factory agrees to a start date |
| **After** | Rest of version 1, in the order the factory needs it | Weekly call with that factory; then the paid pilot | They ask to keep it |

**If a check fails:**

- Fewer than 10 talks by 30 Jan: the problem is outreach. Change the channel (consultants, ex-QA advisor, paid sessions). Do not go back to building.
- Talks happen but the problem is not there: ask what hurts more, and change the demo.
- They like it but no factory will try it: find out who said no and why before building more.

**Safe to build meanwhile,** because the rules require it whoever the customer is: login and roles, audit trail, e-signatures, document versions. **Wait for feedback on:** approval steps, copy issue and return, floor screens, training, reports. **Pause:** more work on themes, notifications, loading and error screens.

- [ ] Clickable demo. *(together)*
- [ ] Message QA / IPQA people on LinkedIn: ask for 20 minutes to learn, offer the ₹500–1,000 voucher. *(you)*
- [ ] 10 talks, each written down the same day. *(you)*
- [ ] Ex-QA advisor. *(you)*
- [ ] One factory trial agreed. *(you)*

The six-week plan in 5.2 starts after the 30 Jan check; its weeks are an order of work, not dates.

### 5.1 Product design
- [x] Design doc (17 Dec). *(research)*
- [ ] Competitor trials: SimplerQMS, QT9, Scilife. *(you)*
- [ ] Screen sketches for version 1. *(research)*

### 5.2 Build version 1 (6 weeks)
- [ ] Week 1: repo, login, roles, database audit trail, e-signatures.
- [ ] Week 2: document control.
- [ ] Week 3: controlled copies with QR and reconciliation.
- [ ] Week 4: training, Hindi floor screens. **Demo ready.**
- [ ] Week 5: import, audit pack, export, backups.
- [ ] Week 6: validation pack v1; first design partner onboarded.

### 5.3 Learn from users
- [ ] User panel: 8–12 QA executives and IPQA people (₹500–1,000 voucher per session). *(you)*
- [ ] Workflow interviews in week 1; weekly screen tests; operator phone test in week 5. *(together)*

### 5.4 Sell to buyers
- [ ] LinkedIn, own-domain email, 20 invites a day; calls with QA heads. *(you)*
- [ ] Demo from week 4; paid pilots (₹1.5 lakh for 3 months, credited to year 1). *(you)*
- [ ] Board numbers for the first 50, 20-question readiness check, tracker, consultant list. *(research)*

### 5.5 Design-partner plants
- [ ] 2–3 plants at the design-partner price; feedback button, usage per role, monthly MD report; weekly user call, monthly buyer review. *(together)*

### 5.6 Advisor
- [ ] Ex-QA head with FDA experience; reviews design and validation pack. *(you)*

**Target by week 14:** 3 factories in a paid pilot, 1 consultant referring, version 2 (Core) live.
