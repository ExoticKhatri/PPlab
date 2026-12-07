# Data platforms

Where we pull data from to understand a group (how big it is, how to reach it, what hurts), what each source gives us, and how we collect it.
Updated 23 Oct 2026. All scrapers run locally with Node.js; raw data stays out of git.

**Run them through the `group-analysis` Claude skill** ([.claude/skills/group-analysis/SKILL.md](../.claude/skills/group-analysis/SKILL.md)): collectors live in [scripts/collect/](../scripts/collect/), each group's settings in `analyses/<group>/config.json`, results in `analyses/<group>/*.md`. The older one-off scripts under `scripts/ad-library`, `scripts/play-reviews` and `scripts/youtube-comments` are superseded.

## At a glance

| Platform | What we get | Whose voice | How | Status |
| --- | --- | --- | --- | --- |
| Meta Ad Library | Live ads aimed at a group | Sellers (what they think hurts buyers) | Playwright, signed out | ✅ Working |
| Google Play Store | App details (downloads, price, ratings) + reviews | End users, some staff | `google-play-scraper` + Playwright search | ✅ Working (details + reviews) |
| YouTube | Comments on "how to start/run X" videos | Owners and would-be owners | `yt-dlp` (all comments) | ✅ Working |
| Google Maps | Businesses per city + their reviews | Customers of small independent businesses | Playwright, signed-in Brave profile | ✅ Working |
| Reddit | Communities, posts + comments from professionals | Staff and owners (mostly global) | Playwright, signed-in Brave profile | ✅ Working (needs one-time sign-in) |
| LinkedIn | People counts by job title, posts | Owners, managers, decision makers | Playwright, signed-in profile | 🆕 Planned (account risk, see below) |
| Google search (autocomplete, "People also ask", related) | What the group types into Google | Owners and would-be owners | HTTP + signed-in Brave profile | ✅ Working |
| Google Trends | Search interest over time and by region | Everyone searching | `google-trends-api` | ✅ Working |
| Competitor pricing | Prices and plans from competitors' own pricing pages + Techjockey listings | Vendors | Headless Chromium (not the signed-in profile) + HTTP | ✅ Working |

**Review sites:** not used for reviews. Capterra, G2 and GetApp block automation (Cloudflare "you have been blocked"), and Techjockey has only a handful of mostly 5★ reviews per product. Techjockey *is* used for listed prices and plans (see Competitor pricing).

**Not useful here:** Google Search Console only reports searches that reached *our own* website, so it can't show what a group searches for in general. Google autocomplete, "People also ask" and Trends answer that question instead.

**Dropped:** Apple App Store (not now) and Google Ads Keyword Planner (needs an ad account with spend).

## Signed-in browser profile (Reddit, Google result pages; later Maps, LinkedIn)

These sites hide data from signed-out automated browsers, so we use one persistent Playwright browser profile:

1. Run `node login.mjs` in `scripts/collect`. Your Brave opens with a separate automation profile (`~/.pplab-browser-profile`), on Google and Reddit sign-in tabs.
2. Sign in by hand, then close the window. The session is saved in that profile (it holds session cookies; it lives outside the repo and must never be committed). It's separate from your everyday Brave profile.
3. Collectors launch Brave with that profile (`lib/browser.mjs`), visible rather than headless, so pages behave as they do for a person.

How we keep it safe:

- Human pace: random 2–6 second pauses (15–40 s between Google result pages), a limited number of pages per run. On a Google captcha the run waits for you to solve it in the window (`captchaWaitSeconds`), then falls back to Bing; other blocks stop that platform cleanly.
- Tabs: tabs restored from the last session are closed at start, and every tab a run opened is closed at the end.
- Pre-flight: `node doctor.mjs` (run automatically by `run.mjs`) checks tools, Brave, the profile and the Reddit/Google sign-ins.
- Per-item retries; one failed item is skipped, not fatal. Google Maps checkpoints every 5 places.
- Parallel runs: `run.mjs` runs the platforms that don't need this profile all at once, and the signed-in ones (Google result pages → Reddit → Maps) one after another alongside them, because only one run can use the profile at a time. `--serial` runs everything one by one. Each platform's output is also saved to `raw/<platform>/run.log`.
- Read-only: the scripts never post, like, message or connect.
- Small batches per group (hundreds of items, not hundreds of thousands).

**Risk:** automation breaks the terms of service of LinkedIn, and to a lesser degree Google and Reddit. LinkedIn is the strictest: it restricts or bans accounts it thinks are automated. Use it sparingly, and accept that the account could be restricted.

## Meta Ad Library

- **What it is:** Meta's public library of every active ad on Facebook and Instagram, searchable by keyword and country.
- **How we pull it:** [scripts/collect/meta-ads.mjs](../scripts/collect/meta-ads.mjs). Headless Playwright opens the library search for each keyword and country in 2 tabs at once (`concurrency`), scrolls until `maxAdsPerKeyword` ads have loaded, and parses one record per ad.
- **Data per ad:** advertiser, ad text, start date (so days running), whether it has multiple versions, which keywords matched, language (from the script: Hindi, Tamil, … or Hinglish/English).
- **Advertiser tags:** a rule-based first pass using `sellerTerms` and `selfTerms` — "sells to the group", "the group advertising itself" (e.g. schools' admission ads) or "noise". The skill checks samples by hand.
- **What it tells us:** whether Meta reaches the group (companies keep paying to target them), what's already sold to them and how crowded each category is, the pain sellers lead with, and which ads last (running for months is the best available sign an ad pays off).
- **Limits:** no spend or targeting data for non-political ads; keyword search is loose, so advertisers are checked by hand; a snapshot of the day it runs.
- **Cost:** free.

## Google Play Store

- **What it is:** the Android apps a group (or its customers) uses: who the competitors are, how big they are, and what users complain about.
- **How we pull it:** [scripts/collect/play-store.mjs](../scripts/collect/play-store.mjs). Finds app IDs through the Play Store website (the library's own search is broken), drops games and `excludeTitles` matches (listed in the .md), ranks the rest by relevance to the search terms (`rankBy`, so consumer apps don't push out niche business tools), then fetches reviews for 4 apps at a time (`concurrency`).
- **Data per app** (`google-play-scraper`, or the app page itself when the library can't parse an app):
  - downloads (`minInstalls` / `maxInstalls`, e.g. "1M+")
  - free or paid, price, currency
  - in-app purchases and their price range, contains ads
  - rating, number of ratings, number of reviews, star histogram (1–5)
  - category, developer, developer website and email
  - released date, last updated, current version, content rating
- **Data per review:** star rating, date, text, thumbs-up count, whether the developer replied.
- **What it tells us:** the competitor landscape with sizes (downloads) and business models (free / paid / in-app purchases), plus what breaks in tools the group already pays for.
- **Limits:** reviewers are mostly end users, not buyers; B2B apps have few reviews; theme counts come from keyword rules, so read a sample.
- **Cost:** free.

## YouTube

- **What it is:** comments under videos like "pathology lab kaise khole" or "tattoo artist no-shows". Owners and would-be owners ask questions and complain there, often in Hindi.
- **How we pull it:** [scripts/collect/youtube.mjs](../scripts/collect/youtube.mjs). `yt-dlp ytsearchN:` finds videos per query, then `yt-dlp --write-comments` pulls every comment and reply (limits set in config) for 3 videos at a time, no API key or login. The .md shows per query how many videos were found vs kept (`minViews`, optional `titleMustMatch`), and each comment records its query.
- **Data per video:** title, channel, views, likes, upload date, duration, description, comment count.
- **Data per comment:** text, author, likes, date, whether it's a reply, whether the creator pinned or hearted it.
- **What it tells us:** the owner's own voice, which Play Store lacks; video titles and view counts also show which topics this group cares about.
- **Fallback:** the official YouTube Data API (free key, 10,000 units/day) if `yt-dlp` gets rate-limited.
- **Cost:** free.

## Google Maps

- **What it is:** the best source for **small independent businesses**, which chain apps don't cover. Two jobs:
  1. **Group size and reach:** how many businesses of a type exist per city, with phone and website.
  2. **Customer pain:** reviews of those businesses (what their customers complain about is often what the owner struggles with).
- **How we pull it:** [scripts/collect/google-maps.mjs](../scripts/collect/google-maps.mjs), in the signed-in Brave profile (signed out, Maps hides reviews). For each "<query> in <location>" it scrolls the results list to the end, opens each place, then opens Reviews sorted lowest-first (configurable) and reads them.
- **Data per place:** name, category, rating (from the place's own panel only), review count, whether reviews are switched off (no Reviews tab — common for schools), address, phone, website, open/closed.
- **Data per review:** stars, the reviewer's own text (never the owner's reply), relative date, owner reply.
- **Output:** per-city places / with reviews / reviews off / reviews read, and chains (3+ places with the same first words) with their share of low reviews. `maxReviewsPerBrand` caps how many reviews one chain contributes.
- **Speed:** search lists are read in one tab (most captcha-prone); places and reviews in 3 tabs at once (`concurrency`), ~5–7 s per place with reviews.
- **Limits:** Maps lists up to ~120 places per search, so search per city or area.
- **Cost:** free (no Places API).

## Contact lists for interviews (leads)

- **What it is:** a calling sheet built from Google Maps runs, for buyer conversations.
- **How:** [scripts/collect/leads.mjs](../scripts/collect/leads.mjs) `node leads.mjs <slug> [more-slugs…] [--out <name>]` reads `raw/google-maps/places.json`. It keeps open places with a phone, drops duplicates and `leads.excludeCategories`, normalises Indian numbers (+91; mobile vs landline), adds a WhatsApp link for mobiles, and ranks `leads.preferCategories` first.
- **Emails:** `--emails` visits each listed website with plain HTTP (homepage, then its contact page, `/contact-us` or `/contact`). It reads email addresses, including Cloudflare-hidden ones, skips template and no-reply addresses, and ranks the site's own domain first. Results are cached in `raw/google-maps/emails.json`. On the MSME runs, about two in three factory websites listed an email.
- **Fast runs:** a Maps run with `reviewsPerPlace: 0` collects contact details only (about 4 s per place).
- **Sending:** [scripts/collect/send-emails.mjs](../scripts/collect/send-emails.mjs) `node send-emails.mjs <slug> --from you@gmail.com [--send] [--followups]` sends the template in `raw/outreach-email.json` through Gmail in the signed-in profile.
  - It is a dry run unless `--send` is given.
  - It checks the signed-in account matches `--from`.
  - One email per company, at most 15 per run, 10 minutes apart, during business hours (Mon–Sat).
  - It logs every send in `raw/outreach-log.json`, so no address gets the same email twice.
  - It stops at the first unconfirmed send.
  - Only emails on the factory's own domain or a free provider are kept; designer and theme-vendor addresses are dropped.
- **Output:** `raw/google-maps/<name>.csv` with blank `status` and `notes` columns for the caller. It stays in raw/, which is gitignored, so phone numbers are never committed.

## Competitor pricing

- **What it is:** what the tools this group already pays for cost. Required in every README.
- **How we pull it:** [scripts/collect/competitor-pricing.mjs](../scripts/collect/competitor-pricing.mjs). For each product in `competitorPricing.products` it opens the vendor's site in Playwright's own headless Chromium (pricing pages are mostly built with JavaScript), follows a "pricing"/"plans" link or tries `/pricing`, and reads price mentions, demo-only signals ("book a demo", "contact sales") and customer-count claims. It also reads the product's Techjockey listing (`/detail/<slug>`, found by trying likely slugs): listed price, plans text, rating and reviews.
- **Finding websites:** give `website` in config when known. Otherwise a paced Bing search is used and only a domain containing the product name is accepted (Bing often returns unrelated sites). DuckDuckGo's HTML search was dropped: it throttles (HTTP 202) after a few queries.
- **Output:** a vendor table (page read, raw price snippets, signals, claims), a Techjockey table and the reviews Techjockey publishes. Snippets are raw text: the analyst turns them into clean plan/price rows.
- **Run it second:** competitors are known only after Meta and Play, so add them to config and run `node run.mjs <slug> competitor-pricing`.
- **Cost:** free.

## RBI penalties (for lender groups)

- **What it is:** every monetary penalty the RBI announced in the chosen years: the lender, its type (co-operative bank, NBFC, bank), the amount and the violation themes (KYC/CKYC, credit bureau reporting, asset classification, exposure limits, fair practices, deposits…). Shows which compliance failures cost lenders money, and names lenders with a fresh problem.
- **How:** [scripts/collect/rbi-penalties.mjs](../scripts/collect/rbi-penalties.mjs) `node rbi-penalties.mjs <slug> [--years 2025,2026]` lists the year's press releases on rbi.org.in (headless Chromium; the newer website.rbi.org.in blocks automation), keeps titles with "penalty", opens each and parses amount and findings. Themes are keyword-matched only on the findings, not RBI's closing boilerplate.
- **Output:** `analyses/<slug>/rbi-penalties.md` and `raw/rbi-penalties/penalties.json` (checkpointed every 20 releases).
- **Cost:** free; ~3 seconds per release.

## RERA developer leads (MahaRERA)

- **What it is:** a contact sheet of Maharashtra developers whose projects are in trouble right now, for the RERA milestone desk outreach.
- **Lists:** [scripts/collect/rera-lists.mjs](../scripts/collect/rera-lists.mjs) `node rera-lists.mjs` reads MahaRERA's three public tables in headless Chromium: projects in abeyance because the completion date lapsed (~4,200), suspended for missed quarterly reports (~1,600), and recent QPR defaulters (~200). Each row has promoter, project, registration number and district. Writes `analyses/rera-leads/raw/lists.json` and `promoters.json` (grouped by promoter, most stuck projects first).
- **Contacts:** [scripts/collect/rera-leads.mjs](../scripts/collect/rera-leads.mjs) `node rera-leads.mjs [--target 200] [--max 1500] [--districts Pune,Thane,…]` searches Google Maps for "<promoter> <district>" in the signed-in Brave profile, falling back to the stuck project's own name (its listing usually carries the sales office phone). A match needs the promoter's distinctive words and a real estate/construction category (a residential category counts only for the project search). Emails come from the website (shared `lib/contacts.mjs`). The `match` column says `exact`, `project` or `partial`; check partial ones before contacting. Checkpoints in `raw/lookups.json`; output `raw/leads.csv` (gitignored).
- **Limits:** MahaRERA's project detail pages sit behind a captcha, so promoter emails and phones are not read from MahaRERA. Most small developers list only a phone on Maps: expect email for roughly 1 in 6 leads.
- **Cost:** free; ~15 seconds per promoter.

## Willingness-to-pay scan (across ideas, not one group)

- **What it is:** public evidence that people already pay for one task on its own, which is the test a wedge product must pass. It feeds the "Pays alone" column and 25% of the score on the Ideas tab.
- **How:** [scripts/collect/wtp-scan.mjs](../scripts/collect/wtp-scan.mjs) `node wtp-scan.mjs [idea-id…]` reads `analyses/wtp-scan/config.json` (per idea: Naukri roles, Google buyer searches, autocomplete seeds). In the signed-in Brave profile it reads Naukri job counts (headless is blocked by Akamai) and Google result pages (sponsored results, ₹ prices, service words); autocomplete runs over plain HTTP with buying-intent words. Checkpoints after each idea; a captcha stops the run and a re-run resumes.
- **Hand-scored part:** whether a priced service or a standalone tool already does exactly this task (`PAID_ALONE` in `app/_components/idea-list/wtp-data.ts`, with the evidence). It counts 65% of the pays-alone score (jobs 10%, Google ads/prices 10%, intent 15%).
- **Output:** `analyses/wtp-scan/wtp-scan.md` (table), `app/_components/idea-list/wtp-scan.json` (numbers for the app), raw pages in `raw/` (gitignored). `node wtp-scan.mjs --summary` rebuilds the outputs from raw data.
- **Caveats:** Naukri counts match words loosely, so generic roles (e.g. "quantity surveyor") inflate counts; the score log-scales jobs and weights them only 10%. Google shows few ads to a signed-in profile for niche B2B terms. Uses the browser profile, so don't run it while send-emails.mjs is sending.
- **Cost:** free; ~1.5 minutes per idea.

## Reddit

- **What it is:** communities of professionals (r/TattooArtists, r/medicallaboratory, r/Teachers). Staff and owners vent there in detail, mostly outside India.
- **How we pull it:** [scripts/collect/reddit.mjs](../scripts/collect/reddit.mjs), inside the signed-in Brave profile, reading Reddit's own JSON (the data the site itself loads) with the session's cookies. Signed-out requests get 403, and old.reddit now redirects logged-in users to the redesign, so page scraping was fragile. It discovers subreddits for group terms (`discoveryQueries`), searches each subreddit and all of Reddit for problem phrases, takes each subreddit's top posts, then reads comments on the most relevant, most-commented threads. Configured subreddits are checked first (missing or private ones are reported and skipped). With `relevanceFilter`, discovered communities and all-of-Reddit posts must mention a group term (`groupTerms`, or the words of `discoveryQueries`); the rest are listed as off-topic.
- **Data per subreddit:** name, members, description. **Per post:** subreddit, title, score, comment count, date, link. **Per thread:** post body and comments (author, score, depth, text, date).
- **Resilience:** one gate paces every request (2–4 s JSON, 6–10 s search pages). A 429, an unexpected 403, HTML instead of JSON, "Failed to fetch" or a failed page load triggers a cool-down (save progress, wait 3 → 8 → 15 min, reset tabs, retry); it stops only after 45 min of waiting. Progress is checkpointed to `raw/reddit/state.json` after every step, so a re-run of the same config resumes (`--fresh` starts over). Signed out → it stops at once with the login instruction.
- **Search fallback:** since Oct 2026 Reddit returns 403 to scripted search JSON (`search.json`, `subreddits/search.json`) while listings and thread JSON still work. The collector then reads the normal search pages in a second tab (post cards and community cards) and fills in each post when its thread is read. Search pages are heavier, so it pauses 4–8 s between them; ~50 fast search pages triggered a temporary rate limit that cleared after ~25 min.
- **Setup:** run `node login.mjs` once and sign in to Reddit. If the session expires the collector stops with a clear message.
- **Limits:** human-paced (~5 s per page); Reddit skews US/global.
- **Cost:** free.

## LinkedIn (planned, use sparingly)

- **What it gives us:**
  1. **Group size:** people search by job title ("tattoo studio owner", "laboratory director", "school principal") with location filters shows how many members match — a real count of reachable decision makers.
  2. **Voice:** posts from owners and managers about their problems.
  3. **Competitors:** company pages (size, followers, recent posts).
- **How:** Playwright with the signed-in profile, a handful of searches per group, read-only.
- **Limits:** free accounts see limited search results per month; LinkedIn actively restricts automated accounts (see Risk above).
- **Cost:** free.

## Google search: autocomplete, "People also ask", related searches

- **What it is:** what people actually type into Google about a topic, e.g. "is it normal to pay a deposit for a tattoo", "pathology lab software price".
- **How we pull it:** [scripts/collect/google-search.mjs](../scripts/collect/google-search.mjs).
  - Autocomplete: Google's suggest endpoint (plain HTTP, no browser) for each seed, "<seed> a…z" and "<question word> <seed>".
  - "People also ask" and related searches: result pages opened in the signed-in Brave profile (a signed-out headless browser gets a captcha). It opens google.com and types each query like a person, with 15–40 s gaps, and clicks a few questions to load more. On a captcha it waits for you to solve it in the window; if Google stays blocked it reads the remaining pages' "People also ask" and related searches from Bing (`bingFallback`). The .md shows the source of each page.
- **What it tells us:** the problems and questions the group searches for, in their own words — for pain points and later for ad and landing-page wording.
- **Limits:** autocomplete has no search volumes; "hits" (how many probes returned a suggestion) is only a rough centrality signal.
- **Cost:** free.

## Google Trends

- **What it is:** relative search interest (0–100) over time and by region, plus related and rising searches.
- **How we pull it:** [scripts/collect/google-trends.mjs](../scripts/collect/google-trends.mjs) with the `google-trends-api` package. Keywords are compared in batches of 5 sharing an anchor keyword; growth = last 12 months vs the 12 months before.
- **Limits:** relative values, not search counts; weekly values are noisy for niche terms; related queries are often empty for small topics.
- **Cost:** free.

**Dropped:** Google Ads Keyword Planner. Real search volumes need an active Google Ads account with spend.

## Other sources worth adding later

| Source | What it adds | Notes |
| --- | --- | --- |
| Facebook Groups | Owner communities (e.g. "Tattoo Artists India", lab owner groups) — very candid | Signed-in profile; only groups you've joined |
| Instagram | Tattoo artists live here: how many exist per city, their bios (booking links = which tools they use) | Signed-in profile; strict on automation |
| JustDial / IndiaMART | Indian business counts and contacts per city and category | Signed out works; good for group size in India |
| Trustpilot | Reviews of big competitors (Booksy, Vagaro, Fresha, Tattoodo) written by paying businesses | Signed out works; competitor-level, not per-group |
| Job posts (Naukri, Indeed) | Which tasks businesses hire people for = manual work software could replace | Signed out works |
| Public registries (NABL labs, UDISE+ schools) | Official counts to replace estimates | Downloadable lists, no scraping needed |

## Rules we follow

- Read-only: never post, message, like or connect from automation.
- Human pace and small batches; on a captcha, wait for a person or switch source — never solve or bypass it automatically.
- The signed-in browser profile and raw scraped data stay local (gitignored). Only summaries go into pplab.
- Numbers shown in pplab are labelled as estimates unless they come from a sourced count.
