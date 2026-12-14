# Roadmap: from goal to first customers

Where the search for our business stands, what we have learned, and what comes next. Written 26 Nov 2026, updated 14 Dec 2026. The detailed method lives in [product-degrees.md](product-degrees.md) (the selection guide and change log); this file is the map.

```text
Step 1  Goal and rules ............................ done
Step 2  Strategy: paid-for, worldwide wedge → degree 1  done
Step 3  Pick the industry and the wedge ........... IN PROGRESS (stuck on validation)
Step 4+ Not known yet: written as we discover them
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

## Step 3. Pick the industry and the wedge (in progress)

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

## Next actions (from 14 Dec 2026)

1. **Pharma GMP: count plants worldwide** from public registers (FDA, EudraGMDP, CDSCO, supplement and cosmetic registrations).
2. **Pharma GMP: real prices and a call list:** eQMS quotes (Qualio, Scilife, QT9, AmpleLogic); plants with recent FDA quality findings.
3. **10 no-pitch calls** (India first, then one other country) before building anything.
