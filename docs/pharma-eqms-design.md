# Pharma eQMS: product design

What we build, why each piece exists, how it works, and how we learn while building.

- Written 17 Dec 2026. Update it as calls, pilots and competitor trials teach us more.
- **Business side:** [pharma-eqms-product.md](pharma-eqms-product.md).
- **Who it is for:**
  - [pharma-target-group.md](pharma-target-group.md)
  - [pharma-persona.md](pharma-persona.md)

**Labels:**

- **[evidence]**: backed by our data or a published source.
- **[rule]**: required by a regulation.
- **[decision]**: our choice.
- **[open]**: answer from calls or pilots.

---

## 1. The product in one paragraph

A quality-records system for small drug and API factories that export to the US. It keeps SOPs and forms under control, proves every person is trained on the current version, and tracks every deviation to a closed, effective CAPA. It also lets the shop floor keep paper, but every printed copy is numbered, QR-coded and accounted for. It is built so the plant is ready for an unannounced FDA inspection on any day. It goes live in days from the plant's existing SOP folder, with the validation evidence included.

**Design goal [decision]:** *"Ready any day."* Every screen should answer: what would an inspector find here today?

---

## 2. What the evidence tells us to build

| What we found | Source | What the product must do |
| --- | --- | --- |
| 87% of FDA India inspections are unannounced (FY2026) | FDA via RAPS, Nov 2026 | A live readiness view, not an "inspection prep" project; an audit pack produced in minutes |
| 15 of 39 Indian letters: records torn, discarded, replaced or backdated | Our reading of FDA letters | **Every blank form issued is numbered and reconciled**; missing copies flagged; no record deleted, only voided with a reason |
| FDA expects blank forms to be controlled, numbered and reconciled | FDA data-integrity guidance, Dec 2018 **[rule]** | Controlled issuance log for forms and logbooks |
| All 39 Indian letters cite investigations; 211.192 is the #2 citation worldwide (164 in FY2025) | Our reading; FDA FY2025 483 data | Deviation/OOS investigation that cannot close without a root cause, impact assessment and a CAPA decision |
| 36 of 39 cite the quality unit; 211.22(d) is the #1 citation (243) | Same | QA approval steps that cannot be skipped; overdue items escalate to the QA head and the MD |
| 211.100(a) written procedures is the #3 citation (162) | FDA FY2025 | Document control as the heart: current version only, periodic review |
| Training cited in 19 of 39 | Our reading | Training tied to SOP versions; no "qualified" status until signed |
| 40 of 242 letters followed a remote records request (704(a)(4)) | Our reading | Export a complete, legible records package within 24 hours |
| Plants stay on paper; floor staff prefer paper | Product doc §8; Reddit and YouTube runs | QR-controlled paper copies; phone scan shows whether a copy is current |
| Incumbents take ~8 months to implement (AmpleLogic, G2) | G2 | Go live in days: import their SOP folder; templates preloaded |
| Validation scares small teams; "prevalidated" claims are distrusted | ISPE 2020; Reddit run | Validation pack included, with our executed test evidence |
| QA staff learn from Hindi videos (CAPA 376K views) | YouTube run | Hindi screens for floor users; plain-language guidance inside forms |
| Per-user pricing hurts plants with many operators | GMPPro ₹25k per user per year | Unlimited floor users; price per factory |
| Schedule M inspections since Jan 2026 | DCGI Nov 2025 | A Schedule M checklist next to the FDA one |
| QA teams are short of people | Naukri: 2,174 QA executive jobs | Fewer clicks; reminders and chasing done by the system |

---

## 3. Who uses it, and what each person needs

| Role | Count in a typical plant [open] | What they do in the product | What they need most |
| --- | --- | --- | --- |
| **MD / owner** | 1 | Reads a monthly readiness report; rarely logs in | One number: are we ready? Is it getting better? |
| **QA head** | 1 | Approves documents, deviations, CAPAs and changes; watches readiness | Everything open in one view; nothing can slip past them |
| **QA executives / document cell** | 2–10 | Draft and revise SOPs; issue and reconcile forms; run training; drive investigations | Speed: fewer clicks, bulk actions, templates |
| **IPQA (shop floor QA)** | 2–6 | Issue forms on the floor; log deviations; check copies | Phone or tablet; QR scan; log in under 2 minutes |
| **Operators** | 20–200 | Read SOPs, sign training, scan a copy to check it is current | Hindi or local language; one tap; no training needed to use it |
| **Production head** | 1–3 | Raise change requests; own deviations in their area | Not slowed down; clear tasks |
| **QC head and analysts** | 2–20 | OOS investigations; lab SOPs | OOS workflow that matches lab practice |
| **IT** (often one person or outsourced) | 0–1 | Approves the vendor | Security answers, hosting in India, backups, exit |
| **Inspector or auditor** | Visit | Read-only view of what they ask for | Fast, legible, complete records |
| **Consultant** (after FDA action) | Visit | Sets up the remediation CAPA plan | Bulk CAPA plan; progress view to show FDA |

**Pricing consequence [decision]:** the QA head and QA executives are full users. Operators, IPQA readers, inspectors and consultants are free "floor" users.

---

## 4. Regulations the product must meet

### 4.1 FDA electronic records and signatures (21 CFR Part 11) [rule]

| Section | Requirement | How we meet it |
| --- | --- | --- |
| 11.10(a) | System validated | Validation pack (section 9) |
| 11.10(b) | Accurate, complete copies, human-readable and electronic | PDF and CSV export of any record with its audit trail |
| 11.10(c) | Records protected and retrievable for the retention period | Backups, no hard deletes, retention settings per record type |
| 11.10(d) | Access limited to authorised people | Login, roles, per-site permissions |
| 11.10(e) | **Secure, computer-generated, time-stamped audit trail**: who, what, when, old and new value; cannot be changed by users | Append-only audit table written by the database itself; reason required for every change to an approved record |
| 11.10(f) | Enforced sequence of steps | Workflow states that cannot be skipped |
| 11.10(g) | Authority checks | Only permitted roles can sign or approve each step |
| 11.10(h) | Device checks where needed | Record which device or terminal is used for floor entries |
| 11.10(i)–(k) | Trained users, written policies, controlled system documentation | Our SOP templates for system use; release notes per version |
| 11.50 | Signature shows printed name, date and time, and meaning (author, reviewer, approver) | Shown on screen and on every printed or exported record |
| 11.70 | Signatures linked to their records; cannot be copied | Signature stored with a hash of the signed content |
| 11.100 | Each signature unique to one person; identity verified | Unique users; no shared logins; admin verifies identity at set-up |
| 11.200 | Signing needs two components (ID and password) | Re-enter password at every signature |
| 11.300 | Password controls, lockout, periodic review | Password rules, lockout after failed attempts, session timeout |

The same design also covers **EU GMP Annex 11** and **WHO data-integrity guidance**, all built on **ALCOA+**: records must be attributable, legible, contemporaneous, original and accurate, plus complete, consistent, enduring and available.

### 4.2 GMP content the records must support [rule]

- **US drug makers:** 21 CFR 211 (quality unit 211.22, training 211.25, written procedures 211.100, records 211.180–198, investigations 211.192).
- **API makers:** ICH Q7 (quality management, documentation and records, change control, deviations).
- **India:** revised Schedule M (pharmaceutical quality system, documentation, change control, deviations, CAPA, product quality review).
- **Supplements later:** 21 CFR 111.

---

## 5. What is in each version

### Version 1: "Docs" (sellable at ₹25,000; weeks 1–6) [decision]

| Module | In v1 |
| --- | --- |
| **Accounts and roles** | Company, site, users, roles, free floor users, login, password rules, session timeout |
| **Audit trail and e-signature** | On every record from day one; Part 11 signature with meaning and re-entered password |
| **Document control** | SOPs, forms, specifications; draft → review → approve → effective → periodic review → superseded → archived; only the current version opens or prints; numbering scheme; change history |
| **Controlled copies (our edge)** | Issue a numbered copy of a form or logbook with a QR code, version and "valid until superseded" stamp; issuance log; return, void or destroy with reason; reconciliation report showing which issued copies are unaccounted for |
| **QR check on the floor** | Scan with any phone: current or superseded, issued to whom, when; no login needed to see "current / not current" |
| **Training** | Training matrix by role; when an SOP becomes effective, the people who need it are assigned automatically; read and sign; optional short quiz; training status per person |
| **Import** | Upload a folder of Word or PDF SOPs; we map titles, numbers and versions; templates preloaded |
| **Audit pack v1** | One click: current SOP list, training status per person, controlled-copy reconciliation, audit trail extract |
| **Export** | Any record, with its audit trail, to PDF or CSV; full company export |
| **Hindi** | Floor screens (read, sign, scan) in Hindi and English |

### Version 2: "Core" (₹50,000; target weeks 7–14) [decision]

- **Deviations and OOS:**
  - log from a phone in under 2 minutes;
  - classify as minor, major or critical;
  - guided investigation (5 Whys, fishbone);
  - root cause and impact assessment are required before closure.
- **CAPA:** owners, due dates, effectiveness check, escalation when overdue (to the QA head, then the MD).
- **Change control:**
  - request → impact check (SOPs, training, equipment, batch records) → approvals;
  - approval automatically opens document revisions and retraining.
- **Readiness score:**
  - a live score mapped to the rules FDA cites most (211.22(d), 211.192, 211.100, 211.188) and to Schedule M;
  - shows "what an inspector would find today";
  - **monthly readiness report emailed to the MD**, so the buyer sees value.
- **Audit pack v2:** adds deviations, CAPAs and changes; inspector read-only view; 24-hour records package for remote requests.
- **Remediation plan:** bulk CAPA plan from a 483 or warning letter, with progress to show FDA (sold as the one-time kit).
- **AI helpers [open]:** draft the deviation description, prompt root-cause questions, suggest which SOPs a change affects.

### Version 3 and later: "Plant" (₹1.25 lakh)

In order:

1. Electronic batch records, starting with QR-controlled paper batch records.
2. Equipment, calibration and logbooks.
3. Supplier qualification.
4. Lab records (LIMS-lite).

See the product doc §6.

### Not building

- LIMS (full);
- MES;
- ERP;
- regulatory submissions;
- complaint handling for marketed products, until asked.

---

## 6. How the main workflows run

### 6.1 Document lifecycle

```
Draft (author) → Review (1+ reviewers sign "reviewed") → Approve (QA signs "approved")
  → Effective on a set date (training assigned automatically; old version superseded everywhere)
  → Periodic review due (e.g. every 2 years) → Revise (new draft) or confirm unchanged
  → Superseded / Obsolete → Archived (kept for the retention period, read-only)
```

Rules:

- one effective version at a time;
- nothing is edited after approval (only a new version);
- every step is signed and in the audit trail.

### 6.2 Controlled copies (forms and logbooks on paper)

```
IPQA requests copies of form F-QA-012 v4 for a batch/area → system issues copy numbers 0231–0235
  → printed with QR, copy no., version, issued-to, date, "valid until superseded"
  → used on the floor → returned and attached to the batch record, or voided/destroyed with reason (signed)
  → reconciliation: issued = returned + voided + destroyed; anything else is flagged "unaccounted"
  → when v5 becomes effective, all open v4 copies are flagged for retrieval
```

This is the direct answer to the 15 letters about torn, discarded and replaced records. A missing page becomes visible the same day, not during the inspection.

### 6.3 Training

```
SOP v5 effective → system assigns "read and understand" to every role in the matrix
  → person reads (time on page recorded) → optional quiz → signs
  → status: qualified on v5; overdue → reminder → escalate to their manager, then QA head
```

### 6.4 Deviation → CAPA (version 2)

```
Log (anyone, < 2 min) → QA classifies (minor/major/critical) → investigation owner assigned
  → investigation: what happened, impact on batches, root cause (required), other batches affected
  → QA approves → CAPA: actions, owners, due dates → done
  → effectiveness check after N days → closed
Overdue at any step → escalate (owner → QA head → MD report)
```

### 6.5 Change control (version 2)

```
Request (what, why) → impact check: affected SOPs, forms, training, equipment, batch records, regulatory filing?
  → approvals (QA + area head) → tasks created automatically (document revisions, retraining)
  → all tasks done → change closed → effectiveness review
```

---

## 7. Screens in version 1

| Screen | Who | Notes |
| --- | --- | --- |
| **Today** | Everyone | My tasks: documents to review or approve, training to sign, copies to reconcile; overdue items first |
| **Documents** | QA, all | List by type and area; status; search; open current version only |
| **Document detail** | QA | Versions, signatures, audit trail, training status of this SOP, issued copies |
| **Editor / upload** | QA | Upload Word or PDF, or edit; numbering; reviewers and approvers |
| **Sign** | All signers | Shows what you are signing and its meaning; password re-entry |
| **Issue copies** | IPQA, document cell | Pick form, quantity, area or batch; print PDF with QR |
| **Reconcile** | IPQA, QA | Open copies by form, area and age; return, void or destroy with reason |
| **QR check** (public page) | Anyone on the floor | Current / superseded, copy number, issued to, date; no login |
| **Training matrix** | QA | Roles × SOPs; who is overdue |
| **My training** | Operators (Hindi) | Read, quiz, sign; big buttons |
| **Users and roles** | Admin | Add users, floor users, roles, sites |
| **Audit pack** | QA head | One click → PDF bundle |
| **Audit trail** | QA head, inspector | Filter by record, user, date |
| **Import** | Our team and admin | Folder upload and mapping |

---

## 8. Technical design [decision, review with an engineer]

| Area | Choice | Why |
| --- | --- | --- |
| Repo | **New repo**, not pplab | pplab is the research playground |
| App | Next.js + TypeScript | What we already use |
| Database | Postgres (Supabase), **Mumbai region (ap-south-1)** | Data in India answers IT's first question; row-level security per company and site |
| Audit trail | Database triggers write every insert and update to an **append-only** audit table (who, when, old and new values, reason); no update or delete permission on it for anyone | Part 11.10(e) enforced below the app, so an app bug cannot skip it |
| No deletes | Records are voided or superseded, never deleted | ALCOA+ "enduring" |
| E-signature | Server-side signing endpoint; re-check password; store signer, meaning, time and a hash of the signed content | 11.50, 11.70, 11.200 |
| Time | Server time (UTC) recorded; shown in IST | Users cannot set the time |
| Files | Object storage; originals kept; rendered PDFs with watermark, copy number and QR | Legible copies (11.10(b)) |
| QR | Signed short URL per copy → public check page | Cannot be forged by printing a new QR |
| Floor | Mobile-first pages; Hindi and English | Phones and shared terminals on the floor |
| Backups | Daily backups plus point-in-time recovery; quarterly restore test recorded | 11.10(c); validation evidence |
| Tests | Unit and integration tests for every rule in sections 4 and 6 (they become the OQ scripts) | Validation pack comes from our own tests |
| Release | Release notes per version, change log, regression run attached | Customers' change control needs this |

---

## 9. The validation pack (included in the price)

Customers' GMP rules require the system to be validated. We hand over most of the evidence.

| Document | Who writes it | Contents |
| --- | --- | --- |
| User requirements (URS) template | Us, edited by customer | Sections 4–7 of this doc as requirements |
| Risk assessment | Us | Each function rated by GMP impact |
| Supplier quality info | Us | How we develop, test and release; our own SOPs |
| IQ (installation) | Us | Environment, version, configuration evidence |
| OQ (operational) test scripts **with our executed results** | Us | Generated from our automated tests, with screenshots |
| Traceability matrix | Us | Requirement → test → result |
| PQ (performance) template | Customer runs it | Short scripts on their own processes |
| Release notes and change impact for every update | Us | So updates don't need full re-validation |

---

## 10. Users and buyers are different people. How we learn from both while building

**The problem.** The person who decides "we'll pay" (the QA head, then the MD) is not the person who uses it all day (QA executives, IPQA, operators). If we only ask buyers, we build something they like in a demo and their team refuses to use. If we only ask users, we build something pleasant that nobody pays for.

**Who answers which question:**

| Question | Who answers it | How we ask |
| --- | --- | --- |
| Which problem is worth paying for first? Will they pay ₹50k? What proof do they need? | **QA head + MD** (buyers) | Calls, demos, paid pilots |
| How does the work really happen on the floor? What fields, which steps, what language? | **QA executives, document cell, IPQA** (power users) | Workflow interviews, screen tests |
| Can they use it without training? | **Operators** (floor users) | Watch them use the floor screens on a phone |
| Will IT and security approve it? | **IT** | Security questionnaire, hosting answer |
| Is it compliant? | **Regulations + our advisor** | Sections 4 and 9; advisor review |

**Rule when they disagree [decision]:**

- Regulations decide **what must be true**.
- Buyers decide **which problem we solve first**.
- Users decide **how the screen works**.

**How we do it, in three circles:**

1. **User panel (from week 1, before any customer).** 8–12 QA executives and IPQA people from LinkedIn, plus ex-QA staff. Naukri shows 2,174 open QA executive jobs, so there are many of them, and they talk freely about the work.
   - Pay ₹500–1,000 a session (voucher) for 30-minute screen tests on our prototype.
   - They tell us the "how", even though they are not our buyers.
2. **Buyer conversations (running now).** QA heads and MDs from the first 50 leads. They answer what is worth paying for and how much. From week 4 we show the demo, and the ask becomes a paid pilot.
3. **Design-partner plants (from version 1).** 2–3 plants where the QA head sponsors a pilot and 3–5 of their team use it daily.
   - **Users:** in-app "feedback" button on every screen; a weekly 30-minute call with the QA executives; a monthly floor visit.
   - **Buyer:** a monthly readiness report to the QA head and MD, and a monthly 20-minute review. "Is this worth ₹50k?" is asked here.
   - **Usage data per role:** who logs in, which screens, where people stop. Users who stop using it is the earliest warning, before the buyer cancels.

**Build cadence [decision]:**

- Release every week.
- Each release note says which feedback it answers.
- Users see their requests shipped, which keeps them engaged.
- Buyers see momentum.

**What we measure:**

| Measure | Who it tells us about | Target in pilots |
| --- | --- | --- |
| Weekly active users / users set up | Users adopt it | > 60% |
| Training sign-offs done in the product (not on paper) | Floor adoption | > 80% |
| Controlled copies issued through the product | Paper control works | All forms in pilot areas |
| Time to produce the audit pack | The "ready any day" promise | < 10 minutes |
| QA head's "would you pay ₹50k?" each month | Buyer value | Yes by month 2 |

---

## 11. Six-week plan for version 1 [decision]

| Week | Build | Learn |
| --- | --- | --- |
| 1 | New repo, auth, companies, sites, roles, audit-trail triggers, e-signature service | User panel recruited; 3 workflow interviews (document cell, IPQA) |
| 2 | Document control: lifecycle, versions, signatures, effective dates | Screen test: document list and sign screen |
| 3 | Controlled copies: issue, PDF with QR, public check page, reconcile | Screen test: issue and reconcile with IPQA people |
| 4 | Training: matrix, auto-assign, read and sign, Hindi floor screens | **Demo ready**: shown in buyer calls; ask for pilots |
| 5 | Import, audit pack v1, export, backups | Operator test on phones; advisor compliance review |
| 6 | Validation pack v1 (tests → OQ evidence), hardening, onboarding first design partner | First pilot live; weekly feedback starts |

---

## 12. Open questions [answer from calls, panel and pilots]

1. Document numbering and approval chains: how many reviewers? Does QC approve its own SOPs?
2. Forms vs logbooks: are logbooks issued like forms? Bound and page-numbered?
3. How do batch records travel today, and when are attached forms reconciled?
4. Languages on the floor: Hindi, Telugu, Gujarati, Marathi? Which first?
5. Shared terminals or personal phones on the floor? Are phones allowed in GMP areas?
6. Do customers' auditors accept electronic training records? (Expected yes; confirm.)
7. Which existing tools must we read from or write to: ERP (SAP B1, Tally), LIMS, Empower?
8. What does the MD actually want to see each month?

## 13. What we learn from the competitor trials (you)

For each of SimplerQMS, QT9, Scilife (and AmpleLogic if a demo is possible), record:

- the steps to create, approve and make an SOP effective;
- how training is assigned;
- how printing and paper are handled;
- what the audit trail looks like;
- setup time;
- what felt slow or confusing.

Add the findings to this doc under each module.
