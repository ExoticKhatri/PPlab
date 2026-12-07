// RBI enforcement: which lenders were fined, how much, and for what.
//
//   node rbi-penalties.mjs <group-slug> [--years 2025,2026]
//
// Reads RBI's press-release archive (rbi.org.in, headless Chromium, read-only) for each year,
// keeps releases whose title mentions a monetary penalty, then opens each release and extracts
// the entity, its type (co-operative bank, NBFC, bank…), the amount and the violations listed.
// Writes analyses/<slug>/raw/rbi-penalties/penalties.json (checkpointed) and
// analyses/<slug>/rbi-penalties.md (summary + empty Insights).

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { groupDir, log, mdTable, pause, rawDir, writeJson } from "./lib/config.mjs";

const P = "rbi-penalties";
const BASE = "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx";

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

// "₹3.10 lakh", "₹11.50 lakh", "₹1.00 crore", "₹10,000" → rupees
export function rupees(text) {
  const m = String(text).match(/(?:₹|Rs\.?|INR)\s*([\d,]+(?:\.\d+)?)\s*(lakh|crore)?/i);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ""));
  return Math.round(n * (/crore/i.test(m[2] ?? "") ? 1e7 : /lakh/i.test(m[2] ?? "") ? 1e5 : 1));
}

export function entityType(name) {
  if (/co-?operative bank|sahakari|maryadit|kendriya|urban bank|nagari|co-op|cooperative|D\.?C\.?C\.? bank|central co-?operative/i.test(name)) return "co-operative bank";
  if (/finance|financ|fincorp|capital|credit|leasing|investments|nbfc|microfin|housing finance|fintech/i.test(name)) return "NBFC / finance company";
  if (/payments bank|small finance bank/i.test(name)) return "payments / small finance bank";
  if (/bank/i.test(name)) return "bank";
  return "other";
}

// Group the stated violations into themes we can count.
const THEMES = [
  ["KYC / CKYC", /kyc|ckycr|know your customer|customer due diligence/i],
  ["Credit bureau (CIC) reporting", /credit information|cic|credit bureau/i],
  ["Loans to directors / related parties", /director|relative|related part/i],
  ["Exposure / lending limits", /exposure|limit|prudential norm|unsecured/i],
  ["Interest rate / charges / fair practices", /interest rate|penal charge|penal interest|fair practices|levy of charges/i],
  ["Capital adequacy / supervisory action", /capital adequacy|supervisory action framework|\bSAF\b/i],
  ["Internal ombudsman / customer service", /ombudsman|customer service|grievance/i],
  ["Deposits (DEA fund, unclaimed, deposit rules)", /depositor education|deaf|unclaimed|deposit/i],
  ["Asset classification / NPA / provisioning", /\bnpa\b|asset classification|provisioning|income recognition|\bsma\b|non-performing/i],
  ["Fraud reporting / monitoring", /fraud/i],
  ["Returns / reporting to RBI", /return|report(ing)? to (the )?rbi|submit/i],
  ["Outsourcing / recovery agents", /outsourc|recovery agent/i],
  ["Gold loans", /gold/i],
  ["Cyber / IT / security", /cyber|information technology|it framework|security/i],
];

// The "All Months" view sometimes loads only part of a year, so read each month separately.
async function listYear(page, year) {
  const found = new Map();
  for (let month = 1; month <= 12; month++) {
    await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 90_000 });
    await page.waitForTimeout(1500);
    await page.evaluate(([y, m]) => window.GetYearMonth?.(String(y), String(m)), [year, month]);
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(3000);
    const rows = await page.evaluate(() =>
      [...document.querySelectorAll("a[href*='prid=']")].map((a) => ({ title: a.innerText.trim(), url: a.href })).filter((r) => /penalty/i.test(r.title)),
    );
    for (const r of rows) found.set(r.url, r);
    await pause(500, 1000);
  }
  return [...found.values()];
}

async function readRelease(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90_000 });
  await page.waitForTimeout(1200);
  return page.evaluate(() => {
    const t = document.querySelector("#doublescroll, .tablebg, #wrapper")?.innerText ?? document.body.innerText;
    return t.replace(/\r/g, "");
  });
}

function parse(item, body) {
  const date = body.match(/([A-Z][a-z]{2,8} \d{1,2}, 20\d{2})/)?.[1] ?? "";
  const entity = (item.title.match(/penalty on (.+?)(?:$| for )/i)?.[1] ?? item.title).replace(/^(M\/s\.?\s*)/i, "").trim();
  const amountText = body.match(/monetary penalty of\s*([^()]*?)(?:\(|on )/i)?.[1] ?? item.title;
  // Violations: the numbered list or the sentence after "non-compliance with".
  const listed = [...body.matchAll(/\n\s*(?:\(?[ivx]+\)|\d+\.|\([a-z]\))\s*([^\n]{20,400})/g)].map((m) => m[1].trim());
  const sentence = body.match(/non-?compliance with ([^\n]{10,500})/i)?.[1] ?? "";
  // The findings ("…had failed to…") sit between the first "non-compliance" and RBI's closing
  // boilerplate; theme matching uses only that stretch so stock phrases don't count.
  const start = body.search(/non-?compliance/i);
  const end = body.search(/This action is based on|is not intended to pronounce|Further, the imposition/i);
  const findings = start >= 0 ? body.slice(start, end > start ? end : undefined) : "";
  const text = [findings.replace(/provisions? of (the )?(directions|act|section)/gi, ""), ...listed].join(" ");
  return {
    title: item.title,
    url: item.url,
    date,
    entity,
    type: entityType(entity),
    amount: rupees(amountText),
    themes: THEMES.filter(([, re]) => re.test(text)).map(([name]) => name),
    violations: listed.slice(0, 6),
    basis: sentence.slice(0, 300),
  };
}

function summary(slug, rows) {
  const byType = {};
  const byTheme = {};
  for (const r of rows) {
    const t = (byType[r.type] ??= { n: 0, total: 0, amounts: [] });
    t.n++;
    if (r.amount) {
      t.total += r.amount;
      t.amounts.push(r.amount);
    }
    for (const th of r.themes) byTheme[th] = (byTheme[th] ?? 0) + 1;
  }
  const median = (a) => (a.length ? a.sort((x, y) => x - y)[Math.floor(a.length / 2)] : 0);
  const fmt = (n) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(2)} lakh` : `₹${n.toLocaleString("en-IN")}`);
  const md = [
    `# RBI penalties — ${slug}`,
    "",
    `Collected ${new Date().toISOString().slice(0, 10)} from RBI's press-release archive by \`scripts/collect/rbi-penalties.mjs\`: ${rows.length} monetary penalty releases. Themes come from the names of the RBI directions each release says were breached (one release can name several). Raw: \`raw/rbi-penalties/penalties.json\`.`,
    "",
    "## Who gets fined",
    "",
    mdTable(["Entity type", "Penalties", "Total", "Median"], Object.entries(byType).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => [k, v.n, fmt(v.total), fmt(median(v.amounts))])),
    "",
    "## What they are fined for",
    "",
    mdTable(["Violation theme", "Penalties"], Object.entries(byTheme).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v])),
    "",
    "## Latest 25",
    "",
    mdTable(["Date", "Entity", "Type", "Amount", "Themes"], rows.slice(0, 25).map((r) => [r.date, r.entity.slice(0, 60), r.type, r.amount ? fmt(r.amount) : "?", r.themes.join(", ") || "—"])),
    "",
    "## Insights",
    "",
    "_To be written._",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(groupDir(slug), "rbi-penalties.md"), md);
}

async function main() {
  const slug = process.argv[2];
  if (!slug || slug.startsWith("--")) throw new Error("Usage: node rbi-penalties.mjs <group-slug> [--years 2025,2026]");
  const years = arg("years", "2025,2026").split(",").map(Number);
  const file = path.join(rawDir(slug, "rbi-penalties"), "penalties.json");
  const saved = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const browser = await chromium.launch({ headless: true });
  const page = await (await browser.newContext({ userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" })).newPage();
  try {
    const items = [];
    for (const y of years) {
      const found = await listYear(page, y);
      log(P, `${y}: ${found.length} penalty releases`);
      items.push(...found);
    }
    const todo = items.filter((i) => !saved[i.url]);
    log(P, `${todo.length} to read (${Object.keys(saved).length} saved)`);
    for (const [n, item] of todo.entries()) {
      try {
        saved[item.url] = parse(item, await readRelease(page, item.url));
      } catch (e) {
        log(P, `  failed ${item.title.slice(0, 60)}: ${e.message.split("\n")[0]}`);
      }
      if ((n + 1) % 20 === 0) {
        writeJson(file, saved);
        log(P, `  ${n + 1}/${todo.length}`);
      }
      await pause(600, 1400);
    }
  } finally {
    await browser.close();
  }
  // Themes come from the names of the RBI directions each notice says were breached
  // ("non-compliance with … directions on 'Know Your Customer (KYC)'…"), the most reliable part.
  for (const r of Object.values(saved)) r.themes = THEMES.filter(([, re]) => re.test(r.basis ?? "")).map(([name]) => name);
  writeJson(file, saved);
  const rows = Object.values(saved).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  summary(slug, rows);
  log(P, `${rows.length} penalties → ${path.join(groupDir(slug), "rbi-penalties.md")}`);
}

main().catch((error) => {
  console.error(`[${P}] ${error.message}`);
  process.exit(1);
});
