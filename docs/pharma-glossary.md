# Pharma quality words: meaning, use, example, leverage

Written 2 Jan 2027, for calls, selling and building SureBatch. The build repo keeps its own shorter list for naming things in code (`medbay/docs/glossary.md`).

**How to read each word**

- **Meaning:** what it is, in simple words.
- **Used:** who uses it, and when.
- **Example:** how you will hear it. The examples are invented.
- **Leverage:** how it helps you sell or build. "None" means you only need to understand it.

**Status tags:** *(v1)* is in our first version, *(v2)* in the second, *(later)* after that, *(not ours)* means other software does it.

Definitions are standard industry meanings in simple words. Have the GMP advisor check any of them before it goes into the product or an advert. Counts from "the 39 Indian letters" are our own reading of FDA warning letters, Jan 2025 to Dec 2026.

---

## Start with these 10

| Word | In one line |
| --- | --- |
| **API** | The chemical in a medicine that does the work |
| **GMP** | The rules for making medicines properly |
| **QA** | The team that approves or rejects everything |
| **SOP** | The approved instructions for a job |
| **BMR** | The full record of how one batch was made |
| **Deviation** | Something did not go as written |
| **CAPA** | Fix the problem and stop it coming back |
| **Data integrity** | The records can be trusted |
| **Audit trail** | Automatic history of who changed what, when and why |
| **Form 483** | The list of problems an FDA inspector leaves behind |

---

## 1. Products and factories

### API (active pharmaceutical ingredient), or "bulk drug"
- **Meaning:** the chemical that treats the patient. Not a software API.
- **Used:** by everyone, to say what a factory makes.
- **Example:** "We make paracetamol API and sell it to tablet companies."
- **Leverage:** ask it first: "Do you make APIs or finished doses?" About 64% of our group make only APIs. Say "bulk drugs" too, as many Indian owners do.

### Formulation, or FDF (finished dosage form)
- **Meaning:** the medicine ready for the patient: tablet, capsule, syrup, injection.
- **Used:** to separate these plants from API plants.
- **Example:** "Unit 1 is API, Unit 2 is formulation."
- **Leverage:** these plants follow slightly different rules (21 CFR 211 instead of ICH Q7). Show each type its own templates.

### Excipient
- **Meaning:** everything in the medicine except the API, such as filler, binder and coating.
- **Used:** in purchasing, testing and production.
- **Example:** "Starch is the excipient in this tablet."
- **Leverage:** none.

### Batch, or lot
- **Meaning:** one quantity made in one run, with its own number.
- **Used:** everywhere. Records, tests, release and recalls are all per batch.
- **Example:** "Batch P-101 is on hold."
- **Leverage:** the best demo is one batch number: "Show me who was trained and which forms were issued for P-101."

### CDMO / CMO (contract manufacturer)
- **Meaning:** a factory that makes medicines for other companies. A CDMO also develops them.
- **Used:** in business talks. In India also "third-party" or "loan licence" manufacturing.
- **Example:** "We are a CMO for three European brands."
- **Leverage:** strong prospects. Each client can audit them, so they face more audits. Ask: "How many customer audits do you have a year?"

---

## 2. People

### QA (quality assurance)
- **Meaning:** the team that controls documents, checks records and decides if a batch can be sold.
- **Used:** the department you will deal with most.
- **Example:** "QA has not released the batch yet."
- **Leverage:** the QA head is our champion. Win them first, then help them convince the owner.

### QC (quality control)
- **Meaning:** the laboratory that tests materials and products.
- **Used:** with samples and test results.
- **Example:** "QC found the sample out of limit."
- **Leverage:** do not mix it up with QA. It makes you look like an outsider. QC's main software is a LIMS, which we do not sell.

### IPQA (in-process QA)
- **Meaning:** QA staff who check work on the production floor while it happens.
- **Used:** in production areas, every shift.
- **Example:** "IPQA signed the cleaning check."
- **Leverage:** they will use our product on the floor. Interview them about screens and scanning.

### Quality unit
- **Meaning:** FDA's name for QA and QC together.
- **Used:** in FDA rules and letters.
- **Example:** "Your quality unit failed to review the records."
- **Leverage:** 36 of the 39 Indian letters fault it. That is the QA head's own department. Mention it calmly, never as a threat.

### RA (regulatory affairs)
- **Meaning:** the team that files papers with FDA and other authorities.
- **Used:** for new products and approvals.
- **Example:** "RA is filing the DMF this month."
- **Leverage:** the FDA register often lists an RA person. Ask them to introduce you to the QA head.

---

## 3. Authorities

### FDA (US Food and Drug Administration)
- **Meaning:** the US authority for medicines. It inspects Indian plants that sell to the US.
- **Used:** in any talk about US exports.
- **Example:** "Our last FDA inspection was in 2023."
- **Leverage:** ask: "When was your last FDA inspection?" An old date means a visit may be near. Never say our software is "FDA approved". FDA does not approve this kind of software.

### CDSCO and DCGI
- **Meaning:** CDSCO is India's central drug authority. The DCGI is its head. State drug inspectors work alongside it.
- **Used:** for Indian licences and inspections.
- **Example:** "CDSCO and the state did a joint inspection."
- **Leverage:** gives a second reason to buy, even when FDA feels far away.

### EMA and EU GMP
- **Meaning:** EMA is the European medicines agency. EU GMP is Europe's rulebook.
- **Used:** by plants that export to Europe.
- **Example:** "We have an EU GMP certificate."
- **Leverage:** ask which markets they sell to. More markets mean more inspectors, and one system can serve them all.

---

## 4. Rules

### GMP / cGMP (current good manufacturing practice)
- **Meaning:** the rules for making medicines safely and the same way each time. The "c" means today's standard.
- **Used:** everywhere.
- **Example:** "This is not GMP-compliant."
- **Leverage:** describe us as "document and quality software for GMP plants".

### GxP
- **Meaning:** all the "good practice" rules together: manufacturing, laboratory, clinical, distribution.
- **Used:** mostly by software sellers and big companies.
- **Example:** "Is this a GxP system?"
- **Leverage:** useful on the website. In calls with small plants, say GMP.

### Schedule M (revised)
- **Meaning:** India's GMP rules. The revised version applies to smaller firms from 1 Jan 2026.
- **Used:** by every Indian medicine factory.
- **Example:** "The drug inspector came for Schedule M."
- **Leverage:** a good opening question: "How did the revised Schedule M change your documents?"

### 21 CFR 210 and 211
- **Meaning:** the US GMP rules for finished medicines.
- **Used:** in 483s and warning letters, by number.
- **Example:** "They cited 211.192" (investigations were not good enough).
- **Leverage:** learn three: **211.22** quality unit, **211.100** written procedures, **211.192** investigations. We cover work under all three.

### ICH Q7
- **Meaning:** the international GMP guide for API makers.
- **Used:** by API plants and their auditors.
- **Example:** "Our system follows ICH Q7."
- **Leverage:** with an API maker, say Q7, not 211. It shows that you know their world.

### 21 CFR Part 11
- **Meaning:** the US rules for electronic records and electronic signatures.
- **Used:** when a plant considers software.
- **Example:** "Is your software Part 11 compliant?"
- **Leverage:** you will be asked this. Honest answer: "It is built to meet Part 11, and we give you the evidence. Your own procedures must also be in place." Software alone cannot make a plant compliant.

### EU Annex 11
- **Meaning:** Europe's rules for computer systems in GMP plants. The 2011 version was still listed in Dec 2026, and a stricter one is in draft.
- **Used:** by plants selling to Europe.
- **Example:** "Our EU auditor asked about Annex 11."
- **Leverage:** build with the draft in mind, but do not sell it as law yet.

---

## 5. Documents

### QMS and eQMS
- **Meaning:** a quality management system is how a plant controls quality. An eQMS is software for it.
- **Used:** eQMS is the name of our product category.
- **Example:** "We are still on a paper QMS."
- **Leverage:** ask: "Is your QMS on paper, Excel or software?" This one question tells you if they are a prospect.

### SOP (standard operating procedure) *(v1)*
- **Meaning:** approved step-by-step instructions for a job.
- **Used:** for every task, from cleaning to testing.
- **Example:** "Follow the SOP for tank cleaning."
- **Leverage:** ask: "How many SOPs do you have, and how do you replace old copies?" The second half usually exposes the pain. We import their SOP folder.

### BMR and BPR *(filling it on screen: later)*
- **Meaning:** batch manufacturing record and batch packing record: every step, weight, time and signature for one batch.
- **Used:** by production while working, then by QA before release.
- **Example:** "Two signatures are missing in the BMR."
- **Leverage:** in version 1 we control the blank copies, not the filling. Say so clearly. Digital batch records are our future bigger product.

### Format, or form *(v1)*
- **Meaning:** a blank sheet filled in during work. Indian plants often say "format".
- **Used:** daily on the floor.
- **Example:** "QA, please issue one cleaning format."
- **Leverage:** use the word "format". It sounds like an insider.

### Logbook *(issue and tracking: v1)*
- **Meaning:** a numbered book of repeated entries, such as machine use and cleaning.
- **Used:** beside each machine.
- **Example:** "Write the cleaning time in the logbook."
- **Leverage:** ask how many logbooks they issue a month. The number shows the workload.

### Controlled copy *(v1)*
- **Meaning:** an official print with its own number, tracked by QA.
- **Used:** whenever a document goes to the floor.
- **Example:** "This is controlled copy 3 of 5."
- **Leverage:** our strongest version 1 feature. Every copy has a QR code, and a scan shows whether it is still valid.

### Issuance and reconciliation *(v1)*
- **Meaning:** issuance is handing out numbered copies. Reconciliation is checking that each one came back or was accounted for.
- **Used:** by QA every day.
- **Example:** "We issued 20, 19 came back. Where is the last one?"
- **Leverage:** 15 of the 39 Indian letters involved torn, discarded or backdated records. Our line: "Every form issued is accounted for."

### Effective, superseded, obsolete *(v1)*
- **Meaning:** in use now, replaced by a newer version, withdrawn completely.
- **Used:** for document versions.
- **Example:** "Version 4 is effective from Monday, so version 3 is superseded."
- **Leverage:** in the demo, scan an old copy and show the warning.

### Training matrix *(v1)*
- **Meaning:** a table of who must be trained on which SOP.
- **Used:** by QA and HR, and checked by inspectors.
- **Example:** "Ramesh is not trained on the new version."
- **Leverage:** when an SOP changes, we show who still needs training. Easy to demo and easy to understand.

### CoA (certificate of analysis) *(not ours)*
- **Meaning:** a summary of test results sent with a batch.
- **Used:** by QC, and given to the buyer.
- **Example:** "Please send the CoA for P-101."
- **Leverage:** none. This is the "test report" people outside pharma think of. Our job is the records behind it.

---

## 6. When something goes wrong

### Deviation *(v2)*
- **Meaning:** something happened differently from the approved instructions.
- **Used:** by production and QA. Graded minor, major or critical.
- **Example:** "Temperature reached 86°C, so raise a deviation."
- **Leverage:** ask: "How many deviations are open today?" If they must go and check, they feel the problem themselves.

### OOS and OOT *(v2)*
- **Meaning:** OOS (out of specification) is a test result outside the limit. OOT (out of trend) is inside the limit but unusual.
- **Used:** by QC and QA.
- **Example:** "Purity is 97.8% and the limit is 98%. That is an OOS."
- **Leverage:** inspectors look hard at how an OOS was closed. We track the investigation, not the test.

### Investigation and RCA (root cause analysis) *(v2)*
- **Meaning:** finding the real reason for a problem.
- **Used:** after a deviation, OOS or complaint.
- **Example:** "'Human error' is not a root cause. Why did he make the error?"
- **Leverage:** all 39 Indian letters mention investigations. This is the strongest reason to move from version 1 to version 2.

### CAPA (corrective and preventive action) *(v2)*
- **Meaning:** corrective fixes the cause of this problem. Preventive stops similar ones.
- **Used:** after investigations, audits and inspections.
- **Example:** "CAPA: replace the sensor, and check all similar sensors by the 30th."
- **Leverage:** ask: "How do you know which CAPAs are overdue?" Excel usually fails here.

### Effectiveness check *(v2)*
- **Meaning:** checking later that the fix worked.
- **Used:** weeks or months after a CAPA.
- **Example:** "No repeat in three months, so the CAPA is effective."
- **Leverage:** easily forgotten on paper. We create the reminder automatically.

### Change control *(v2)*
- **Meaning:** approval before changing a machine, process, supplier or document.
- **Used:** by every department.
- **Example:** "Raise a change control before moving that machine."
- **Leverage:** one change can affect many SOPs and people. Showing that link is hard to do on paper.

### Complaint and recall
- **Meaning:** a customer reports a problem. In a recall, product is taken back from the market.
- **Used:** by QA after sale.
- **Example:** "The complaint is linked to batch P-101."
- **Leverage:** not in version 1 or 2. Ask about it, but do not promise it.

---

## 7. Trust in records

### Data integrity
- **Meaning:** records are true, complete and unchanged.
- **Used:** by inspectors and auditors. A very serious subject.
- **Example:** "The torn page is a data integrity issue."
- **Leverage:** our core message: "Nothing goes missing without you knowing." Never suggest that the prospect is hiding something.

### ALCOA+
- **Meaning:** the checklist for a good record: **A**ttributable (who), **L**egible, **C**ontemporaneous (written at the time), **O**riginal, **A**ccurate. The "+" adds complete, consistent, enduring and available.
- **Used:** in training and audits.
- **Example:** "He filled the log at the end of the shift, so it is not contemporaneous."
- **Leverage:** good topic for posts and videos. A Hindi video on it has over 2 lakh views.

### Backdating
- **Meaning:** writing an earlier date than the real one.
- **Used:** as an accusation in inspections.
- **Example:** "The log was backdated."
- **Leverage:** our system sets the time itself. For paper forms, we can prove only when the copy was issued and returned.

### Audit trail *(v1)*
- **Meaning:** an automatic history of who changed what, when, and the old and new values. Nobody can switch it off or edit it.
- **Used:** in every GMP computer system.
- **Example:** "Show me the audit trail for this SOP."
- **Leverage:** Excel has no proper one. Simple comparison: "Can your Excel show who changed this, and why?"

### E-signature *(v1)*
- **Meaning:** a legal signature in software, with name, time and meaning (reviewed, approved).
- **Used:** for approvals and training.
- **Example:** "The QA head approved it by e-signature."
- **Leverage:** approvals stop waiting for a person to return to the office. Each signature asks for identity again.

---

## 8. Checks and inspections

### Inspection and audit
- **Meaning:** an inspection is by a government authority. An audit is by a customer, a consultant or the plant itself.
- **Used:** people mix them up, so ask which one.
- **Example:** "FDA inspection in March, customer audit in May."
- **Leverage:** ask: "Tell me about your last audit. What did you do in the days before?" It is the best question you have.

### Unannounced inspection
- **Meaning:** the inspector arrives without warning.
- **Used:** more often now. 87% of FDA inspections in India in FY2026 to date, up from 47% in FY2025 (reported by RAPS, Nov 2026).
- **Example:** "They came at 9 in the morning. Nobody knew."
- **Leverage:** our line: "Ready any day, not just audit week."

### Form 483
- **Meaning:** a list of problems (observations) the FDA inspector gives at the end. Not yet a punishment.
- **Used:** on the last day of an inspection.
- **Example:** "We got a 483 with four observations."
- **Leverage:** the plant should answer within 15 business days, so timing matters. Contact them with help on organising the answer, not with fear.

### NAI, VAI, OAI
- **Meaning:** FDA's grades. NAI: no action. VAI: fix it yourself. OAI: serious, FDA may act.
- **Used:** after FDA reviews the inspection.
- **Example:** "We were classified VAI."
- **Leverage:** FDA publishes many of these, so you can choose whom to call. VAI is a good target: real problems, and still time to fix them.

### Warning letter
- **Meaning:** a formal, public FDA letter about serious problems.
- **Used:** after a bad inspection or weak answer.
- **Example:** "Their customers saw the warning letter online."
- **Leverage:** a clear trigger to contact them, and their consultant. They are stressed, so offer something useful first.

### Import alert (66-40)
- **Meaning:** FDA's list of firms whose medicines can be stopped at the US border because of GMP problems.
- **Used:** in the worst cases.
- **Example:** "They have been on 66-40 since 2019."
- **Leverage:** 112 Indian firms were on it in Dec 2026. Strong need, but money may be tight, and software alone will not get them off.

### Remediation
- **Meaning:** the big clean-up after serious findings, often led by a consultant.
- **Used:** after a 483 or warning letter.
- **Example:** "Remediation will take a year."
- **Leverage:** consultants choose the tools here. Make them partners.

### Mock inspection, or gap assessment
- **Meaning:** a practice inspection, or a comparison with the rules, to find weak points.
- **Used:** before a real inspection.
- **Example:** "The consultant is doing a mock FDA audit."
- **Leverage:** a free readiness check is a small version of this. It is a good first gift.

### Audit-ready, or inspection-ready
- **Meaning:** able to show the right records at any time.
- **Used:** by management and consultants.
- **Example:** "Are we audit-ready?"
- **Leverage:** use their phrase in our headline. Do not promise that they will pass.

---

## 9. Software words

### DMS, LIMS, MES and eBMR
- **Meaning:** DMS: document software. LIMS: lab software. MES: production software. eBMR: digital batch records.
- **Used:** when comparing tools.
- **Example:** "We have a LIMS, but documents are on paper."
- **Leverage:** ask what they already own. Our version 1 is close to a DMS with training and copy control. A plant with a LIMS has already accepted software, so it is a warmer prospect.

### Validation, or CSV (computer system validation)
- **Meaning:** written proof that a system does its job correctly. Here, CSV is not a spreadsheet file.
- **Used:** before a plant uses any GMP software.
- **Example:** "Who will do the validation?"
- **Leverage:** a common reason to delay buying. We give a ready validation pack, and the plant reviews and approves it.

### URS, IQ, OQ, PQ
- **Meaning:** URS: what the plant needs. IQ: installed correctly. OQ: functions work. PQ: works in their real use.
- **Used:** inside validation.
- **Example:** "Please send your IQ and OQ documents."
- **Leverage:** having these ready makes a small company look serious.

### CSA (computer software assurance)
- **Meaning:** FDA's lighter, risk-based way to test software. The final guidance (Feb 2026) is for **medical devices**.
- **Used:** often by software sellers.
- **Example:** "We follow a CSA approach."
- **Leverage:** do not claim that it is the rule for medicine plants. Knowing this builds trust.

---

## 10. Business words

### DMF (drug master file)
- **Meaning:** an API maker's confidential file with FDA. Its customers refer to it in their own filings.
- **Used:** when selling API to the US.
- **Example:** "We filed our first DMF."
- **Leverage:** a first DMF is a buying moment, because US attention is coming.

### ANDA
- **Meaning:** the US application to sell a generic (copy) medicine.
- **Used:** by finished medicine makers.
- **Example:** "Our ANDA is waiting for a site inspection."
- **Leverage:** a pending ANDA means a lot of money depends on the next inspection.

### Vendor qualification, or supplier audit
- **Meaning:** checking a supplier before buying from them, and again later.
- **Used:** by API buyers and plants.
- **Example:** "Their auditor is coming to qualify us."
- **Leverage:** works both ways. Our customers are audited by their buyers. They will also audit **us** as a software supplier, so keep our own SOPs, security and backup evidence ready.

### Quality agreement
- **Meaning:** a contract saying who is responsible for which quality task.
- **Used:** between a plant and its customer or contractor.
- **Example:** "The agreement says deviations must be reported quickly."
- **Leverage:** plants may ask us for one. Prepare a simple version.

### APQR / PQR (annual product quality review)
- **Meaning:** a yearly review of all batches, problems and changes for one product.
- **Used:** by QA once a year per product.
- **Example:** "Twelve APQRs are due by March."
- **Leverage:** collecting the data by hand is slow. A possible later feature, not promised yet.

---

## Questions that use these words

1. "Do you make APIs or formulations?"
2. "Is your QMS on paper, Excel or software?"
3. "When was your last inspection, and how did you prepare?"
4. "How do you issue and reconcile formats and BMR copies?"
5. "When an SOP changes, how do you remove the old copies?"
6. "How do you know which CAPAs are overdue?"

Ask one, then listen. Do not fill a call with technical words to impress. If you do not know something, say: "I am from software, not pharma. Can you explain how you do it here?" QA people will respect that more than a wrong word.

## Never say

| Do not say | Say instead |
| --- | --- |
| "FDA-approved software" | "Built to meet 21 CFR Part 11" |
| "You will pass every inspection" | "You can find and show your records quickly" |
| "We make you compliant" | "We help you control documents and training" |
| "We replace your BMR" | "We control every BMR copy you issue" |
| "We have deviations and CAPA" (before version 2 is live) | "That is planned for version 2" |
