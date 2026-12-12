# Roadmap: from goal to first customers

Where the search for our business stands, what we have learned, and what comes next. Written 26 Nov 2026, updated 12 Dec 2026. The detailed method lives in [product-degrees.md](product-degrees.md) (the selection guide and change log); this file is the map.

```text
Step 1  Goal and rules ............................ done
Step 2  Strategy: paid-for wedge → degree 1 → global  done
Step 3  Pick the industry and the wedge ........... IN PROGRESS (stuck on validation)
Step 4+ Not known yet: written as we discover them
```

Also shown in pplab's Roadmap tab (`app/_components/roadmap/roadmap-data.ts`); update both together.

---

## Step 1. Goal and rules (done)

- **Goal:** ₹50 Cr of revenue per year (≈ ₹4.17 Cr a month), from a stable business. See [the target](product-degrees.md#1-the-target) for the customer math.
- **Form:** a SaaS product, sold as a recurring subscription.
- **Global later:** India is the proving ground, but the product we grow into must also sell in other countries. An idea whose degree-1 product can only ever work in India is weaker.
- **Customers:** high-paying business groups only. A cheap ticket needs a huge share of the market (₹5,000/month needs 8,334 customers).
- **Working rules:** research before building; no money spent until a test justifies it; personal data (phones, emails) never committed; no captchas bypassed; every change committed and pushed.

## Step 2. Strategy (done)

1. **Enter with a job they already pay for today** (degree 2): something the customer already pays a vendor, consultant, CA or staff member to do. Do it better, beside their current system. Not a problem we found and a service we invented for it.
2. **Expand into the degree-1 product**, the system the business runs on.
3. **Take the degree-1 product global**, adding each country's rules as a module.

Before picking a wedge, an idea must pass **four gates**: paid for today, ₹50 Cr math, leads to degree 1, can go global. See [the selection rules](product-degrees.md#4-selection-rules).

## Step 3. Pick the industry and the wedge (in progress)

### What we did

1. **Researched 12 business groups** with the collectors (Meta ads, Play Store, YouTube, Google, Trends, Reddit, Maps, competitor prices): `analyses/<group>/README.md`.
2. **Ranked 33 ideas** on the Ideas tab: ticket, group size, competitors, build and marketing difficulty.
3. **Added a "pays alone" test** (Nov 2026): does anyone already pay a service or a tool for exactly this task? It is now 25% of the score (`analyses/wtp-scan/`).
4. **Deep dives** on the top ideas, each with sourced facts (`/ideas/<id>` pages): MSME receivables, real estate milestone desk, exporters' compliance desk, college admissions CRM, college accreditation desk.
5. **First outreach test: MSME receivables.** 25 factories emailed, no replies; the idea was dropped on 6 Nov.
6. **Real estate milestone desk chosen to test next, then found too small (7 Dec):** We decided the developer is the customer and the CA is a partner (free seat, referral fee); mapped the developer's workflows ([workflow-research.md](../analyses/rera-leads/workflow-research.md)); built lead tools from MahaRERA's public data; wrote a [call guide](../analyses/rera-leads/call-guide.md) around each project's lapse date. The ₹50 Cr check then showed it tops out around ₹25–30 Cr.
7. **Small lenders researched (7–9 Dec):** NBFCs and urban co-op banks; 466 RBI penalty notices collected; offer, workflow and tools mapped on the [idea page](../app/_components/idea-detail/small-lenders.ts).
8. **Method changed (12 Dec):** our small-lender "compliance desk" rested on proven fines but an invented service. New rule: the wedge must be a job they already pay for; the guide gained four gates and a "map what they already pay for" step.

### Where each idea stands

| Idea | Status | Why |
| --- | --- | --- |
| Small lenders (NBFCs, co-op banks) | **Researching** | RBI fined 367 small lenders in 2025–26 (36% for KYC). Wedge candidate moved to **KYC cleanup and upload**, which lenders already buy from vendors; ₹50 Cr reachable as their loan system (~420 lenders at ₹1 lakh/month); same lender types abroad (Indonesia, Nigeria, Kenya). Risk: NUCFDC's shared platform for co-op banks |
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
10. **Plan for global from the start.** Compliance wedges rarely travel (every country has its own regulator); the degree-1 product must.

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
4. **Can go global:** the same customer exists in other countries and the degree-1 product travels.
5. **Public trigger:** we can find who has the problem *now* and name the right person.
6. **Deliverable by hand:** we can do the first jobs ourselves, without software.

| Idea | 1. Paid today | 2. ₹50 Cr | 3. Degree 1 | 4. Global | 5. Trigger | 6. By hand |
| --- | --- | --- | --- | --- | --- | --- |
| Small lenders: KYC cleanup → loan system | Yes (CKYC vendors; price to confirm) | Yes (as loan system) | Yes | Weak (rules local; loan system travels) | Yes (RBI penalty notices) | Weak (needs their data) |
| Real estate milestone desk | Yes | **No** | Yes | No (RERA is India-only) | Yes | Yes |
| Exporters' compliance desk | Yes | Weak | Yes | Weak | Weak | Yes |
| College admissions CRM | Yes | Weak | Yes | Weak | Weak | Weak |

Small lenders is the only idea that passes the four gates today, with "global" and "by hand" still weak; real estate fails the ₹50 Cr gate.

## Next actions (small lenders, decide by 26 Dec 2026)

1. **Map what they already pay for** (desk research): core and loan software, CKYC upload vendors, CA compliance packages, auditors, credit bureaus; price and proof for each.
2. **Check NUCFDC's Bank in a Box:** which compliance jobs it covers and its price, before calling any co-op bank.
3. **Build the call list:** fined small NBFCs first (co-op banks after the NUCFDC check); public contacts only, kept out of git.
4. **10 no-pitch calls:** "What do you pay outsiders for today? Who does your KYC uploads, what goes wrong, what does it cost?"
5. **Pick the wedge from their answers.** KYC cleanup and upload is the lead candidate; offer to do one cleanup by hand, then ask for payment on the next.
6. **Global check:** confirm the loan-system need in one country abroad (Indonesia's BPRs or Nigeria's microfinance banks) from public sources.
