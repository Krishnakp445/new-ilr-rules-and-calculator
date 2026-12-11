# HLD – New ILR Rules & Calculator

High-Level Design · 11 Dec 2026 · Author: Krishan · © 2026 Krishan (Signature-ID KRISHAN-ILR-2026-7F3A9C)

## Overview

New ILR Rules & Calculator is a static, browser-only web application. It compares the current UK Indefinite Leave to Remain (ILR) rules with the Earned Settlement rules starting 27 January 2027, and calculates a person's ILR date, visa renewal plan and personalised advice. There is no backend, no database and no user data storage.

| Item | Detail |
| --- | --- |
| Live site | [new-ilr-rules-and-calculator.netlify.app](https://new-ilr-rules-and-calculator.netlify.app) |
| Source code | This repository (public) |
| Owner | Krishan (Signature-ID KRISHAN-ILR-2026-7F3A9C) |
| Rules basis | Statement of Changes HC 791, laid 10 Dec 2026 |
| Hosting | Netlify (free tier, static hosting) |
| Technology | HTML, CSS, JavaScript (no framework, no build step) |

**Users:** migrants in the UK (mainly Skilled Workers) and their families who want to know how the 2027 rule changes affect their ILR date and visa renewals.

**In scope:** rules comparison, ILR date calculator, visa renewal planner, advice engine, official source links, privacy notice.

**Out of scope:** user accounts, saving results, legal advice, application submission, live data feeds from the Home Office.

## System architecture

The app is fully client-side: Netlify serves three static files over HTTPS and the visitor's browser does all the work. There is no application server, API or database.

```mermaid
flowchart TB
    Dev["Developer<br/>Git + Netlify CLI"]
    GH["GitHub repo<br/>Source code and history"]
    NF["Netlify CDN<br/>Hosts the 3 static files"]
    Dev -- "git push" --> GH
    Dev -- "netlify deploy --prod" --> NF
    GH -. "auto-deploy once linked" .-> NF
    NF -- "HTTPS: HTML, CSS, JS" --> Browser
    subgraph Browser["Visitor's browser — no data leaves it"]
        HTML["index.html<br/>Page structure and form"]
        CSS["styles.css<br/>Design and layout"]
        JS["app.js<br/>Rules data + countdown<br/>ILR engine: calculate()<br/>Renewal planner: renewalPlan()<br/>Advice engine: buildAdvice()<br/>Ownership signature"]
    end
```

The developer pushes code to GitHub for history and deploys to Netlify with the CLI; once Netlify is linked to the repo, a push deploys automatically.

## Components and modules

The application is three runtime files plus project files. All logic lives in `app.js`, wrapped in one self-contained function so nothing leaks into the page except the `whoBuiltThis()` check.

| File | Language | Responsibility |
| --- | --- | --- |
| `index.html` | HTML | Page structure, form fields, empty containers that JavaScript fills |
| `styles.css` | CSS | Visual design, layout grid, responsive breakpoints (860 px, 600 px, 480 px), print styles |
| `app.js` | JavaScript | Rules data, calculations, rendering, advice, signature |
| `netlify.toml` | TOML | Hosting config: no build, publish root, hide project files (404) |
| `README.md`, `docs/` | Markdown | Project documentation (repo only, blocked on the live site) |
| `.gitignore` | Text | Excludes the local `.netlify` folder from Git |

**Modules inside `app.js`:**

| Module | Key functions | Purpose |
| --- | --- | --- |
| Ownership signature | `zwEncode`, `zwDecode`, `stampSignature`, `whoBuiltThis` | Hidden watermark and ownership check |
| Constants | `RULE_DATE`, `B2_DATE`, `HIGH_SALARY`, `PUBLIC_SALARY`, `IHS_PER_YEAR` | All dates and thresholds in one place |
| Rules data | `RULES` array, `renderRules`, `renderCountdown` | Builds the 11 comparison cards and the countdown |
| Date helpers | `d`, `today`, `addYears`, `addMonths`, `addDays`, `fmt`, `diffText` | UTC-safe date maths and UK date formatting |
| ILR engine | `calculate`, `renderResult`, `timeline` | Works out the ILR date and scenario |
| Renewal planner | `renewalPlan`, `renderRenewal` | Renewal schedule, length and surcharge estimate |
| Advice engine | `buildAdvice` | Chooses and orders the advice tips |
| Form controller | `readForm`, `onSubmit`, `init` | Reads input, validates, runs the pipeline |

## Page layout

The site is a single page. Sections stack top to bottom, and the sticky header links to each one.

1. **Header (sticky):** title, "from 27 January 2027" tagline, menu links (Rules, Calculator, Renewal, Advice, Official links).
2. **What's changing (upper half):** countdown badge, legend, 11 rule cards. Each card shows Now → From 27 Jan 2027 (or Proposed), a status tag (Changing, No change, Proposed) and an "Official source" link.
3. **ILR date calculator (lower half):** form on the left, result card on the right (stacked on phones). The result shows the verdict, estimated ILR date, current vs new rules dates and a progress timeline.
4. **Visa renewal plan:** expiry, renewal window or planned date, recommended length, surcharge estimate, and a renewal schedule table ending in the ILR row.
5. **Personalised advice:** tip cards sorted urgent (red), info (amber), good (green), plus the legal disclaimer.
6. **Privacy disclaimer:** five statements confirming no data is stored or sent.
7. **Official government sources:** 15 verified GOV.UK and Parliament links in three groups.
8. **Footer:** privacy line and "Designed & built by Krishan" (carries the hidden watermark).

## Application flow

The page builds its static content on load, then a single click on Calculate runs the whole pipeline in under a second, entirely in the browser.

```mermaid
flowchart LR
    A["1. Page loads<br/>Netlify serves 3 files"] --> B["2. init()<br/>Stamp hidden signature<br/>Build 11 rule cards<br/>Start countdown"]
    B --> C["3. User fills form<br/>Route, dates, salary,<br/>English, sponsor plans"]
    C --> D["4. Click Calculate<br/>readForm() collects input"]
    D --> E{"Start date valid?"}
    E -- no --> F["Show field error<br/>Missing or in the future"]
    F -- "user fixes and retries" --> C
    E -- yes --> G["5. calculate()<br/>ILR dates under both rules<br/>Pick the scenario"]
    G --> H["6. renewalPlan()<br/>Schedule, length,<br/>surcharge estimate"]
    H --> I["7. Render<br/>Result card + timeline<br/>Renewal table"]
    I --> J["8. buildAdvice()<br/>Tips sorted urgent, info, good"]
    J --> K["9. Results on screen<br/>Nothing stored or sent"]
```

Only the start date is mandatory; every other field refines the result. If the start date is missing or in the future, the field is highlighted and nothing else runs.

## ILR calculation logic

`calculate()` runs up to four checks in order and stops at the first match. The result is one of five scenarios, and the matched scenario drives the result card, the renewal plan and the advice.

```mermaid
flowchart TB
    Q0{"Skilled Worker-type route?"}
    Q0 -- no --> O0["Unchanged route<br/>Global Talent 3 yrs · Partner, BN(O),<br/>Ancestry 5 yrs · Long Residence 10 yrs"]
    Q0 -- yes --> Q1{"Can apply by 26 Jan 2027?"}
    Q1 -- yes --> O1["apply-now · current rules<br/>5 years; apply from 28 days before,<br/>no later than 26 Jan 2027"]
    Q1 -- no --> Q2{"5 years within current visa?"}
    Q2 -- yes --> O2["transitional · 5 years<br/>Reaches 5 years in the visa held on<br/>27 Jan 2027; apply before it expires"]
    Q2 -- no --> Q3{"Meets a 5-year exception?"}
    Q3 -- yes --> O3["five · 5 years under new rules<br/>Salary £50,271+, or care, health,<br/>education or public service at £25,000+<br/>Apply within 28 days of 5 years"]
    Q3 -- no --> O4["ten · 10 years (new default)<br/>Earliest ILR = start date + 10 years<br/>Advice shows how to get back to 5"]
```

The current-rules date is always start date + the route's current period (5 years for Skilled Worker routes); the earliest application date is 28 days before it. A blank salary is treated as unknown, so the 10-year result carries a note showing the 5-year date at £50,271 or more.

## Visa renewal plan logic

`renewalPlan()` decides whether the person needs a visa renewal before ILR, and if so when and for how many years. The ILR application date it targets is the earliest ILR application date from the calculation.

| Plan type | Condition | Output |
| --- | --- | --- |
| `na` | Route is Long Residence | Explains it is not a renewable route |
| `noexpiry` | No visa expiry entered | Prompts for the expiry date |
| `expired` | Expiry date is before today | Urgent warning about overstaying |
| `covered` | ILR can be applied for before expiry | "No renewal needed", with days of spare cover; warns if under 60 days |
| `plan` | Visa expires before ILR | Renewal schedule (below) |

**Schedule rules (type `plan`):**

- Application window = from 90 days before expiry to the day before expiry. The CoS start date must be within 3 months of the application.
- Sponsor preparation date = 120 days before expiry, or 30 days before the planned date when one is entered.
- Planned date (optional) replaces the window start for the first renewal and is classed as `ok`, `tight` (under 21 days before expiry), `early` (before the window) or `late` (after expiry).
- Length when "Recommend for me": the smallest whole number of years that reaches the ILR application date plus 60 days, capped at 5 years for Skilled Worker routes.
- Length when chosen by the user: that length, repeated until the ILR date is covered.
- Fixed lengths for other routes: Partner 2.5 years; Global Talent, BN(O), UK Ancestry up to 5 years.
- Repeats until the new expiry passes the ILR application date (maximum 10 renewals).
- Health surcharge estimate = total renewal years × £1,035 per adult.

## Advice engine

`buildAdvice()` checks the calculation result and the inputs against a fixed set of rules. Each matching rule adds one tip, and tips are sorted urgent → info → good before display.

| Trigger | Tip | Level |
| --- | --- | --- |
| Scenario `apply-now`, window open | Act before 27 January 2027 | Urgent |
| Scenario `apply-now`, deadline passed | Old-rules deadline has passed | Urgent |
| Scenario `transitional` | Keep your current permission valid | Info |
| Scenario `five` with a deadline | Use the 28-day window | Urgent |
| Scenario `ten`, salary blank | Enter your salary for an accurate result | Urgent |
| Scenario `ten`, salary under £50,271 | Salary could cut 5 years off (shows the gap) | Info |
| Scenario `ten` | Plan for extensions; check other routes | Info |
| Care route, no pre-12 May 2025 grant | Care worker cut-off | Info |
| Skilled Worker route, start before 4 Apr 2024 | Transitional (lower) going rates apply | Info |
| Salary entered and under £25,000 | Salary below £25,000 | Urgent |
| Planned renewal `ok` / `tight` / `early` / `late` | Planned date works, or the matching warning | Good / Urgent |
| Planned renewal entered | Be in the UK when you apply and stay until decided | Info |
| No planned date, window opens within 30 days | Renewal window opens soon / is open | Urgent |
| Sponsor will not renew | Secure a new sponsor before expiry | Urgent |
| Sponsor not sure | Get renewal confirmed in writing | Urgent |
| Chosen length needs extra renewals | Consider a single longer renewal | Info |
| Skilled Worker, ILR application on or after 26 Mar 2027, English B1 or none | You will need B2 English (approved SELT) | Urgent |
| English C1 | Strong English (C1 counts if approved and valid) | Good |
| Life in the UK not passed | Pass Life in the UK | Info |
| Absence over 180 days / over 120 days | Absences over 180 days / Watch your travel | Urgent / Info |
| Public funds ticked | Public funds may count against you | Urgent |
| Debts ticked | Clear government debts | Urgent |
| Sponsor risk ticked | Sponsor risk | Urgent |
| Non-Skilled Worker route | Your route may change later | Info |
| Always | Document checklist | Good |

## Data model

All data lives in memory for one calculation and is discarded on refresh. There is no persistence layer.

**Inputs (form → `readForm()`):**

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `name` | text | No | Used only in the result heading |
| `route` | select (9 routes) | Yes | sw, care, health, public, gt, partner, bno, ancestry, longres |
| `start` | date | Yes | Route start date; cannot be in the future |
| `expiry` | date | No | Needed for transitional protection and the renewal plan |
| `salary` | number (£) | No | Blank = unknown (not £0) |
| `english` | select | No | B1, B2, C1, exempt, not tested |
| `absence` | number (days) | No | Most days outside the UK in any 12 months |
| `litu` | select | No | Life in the UK passed / not yet |
| `sponsorRenew` | select | No | yes / notsure / no |
| `renewYears` | select | No | auto or 1–5 years |
| `planned` | date | No | Planned renewal application date |
| `pre2025`, `publicFunds`, `debts`, `sponsorRisk` | checkboxes | No | `pre2025` auto-ticks when start is before 12 May 2025 |

**Key constants:**

| Constant | Value | Meaning |
| --- | --- | --- |
| `RULE_DATE` | 2027-01-27 | Earned Settlement phase 1 starts |
| `LAST_OLD_DAY` | 2027-01-26 | Last day to apply under current rules |
| `B2_DATE` | 2027-03-26 | B2 English for Skilled Worker settlement |
| `WHITE_PAPER` | 2025-05-12 | Care, health and education cut-off |
| `PRE_APRIL_2024` | 2024-04-04 | Transitional going-rate cohort |
| `HIGH_SALARY` | £50,271 | Five-year salary threshold |
| `PUBLIC_SALARY` | £25,000 | Care, health, education and public service threshold |
| `IHS_PER_YEAR` | £1,035 | Health surcharge per adult per year |

**Rules data:** `RULES` is an array of 11 objects `{icon, title, tag, now, next, src, prop?}`. `tag` is changed, same or proposed; `src` is the official link.

**Result object (`calculate()`):** `currentDate`, `currentEarliest`, `newYears`, `newDate`, `finalDate`, `applyFrom`, `applyBy`, `scenario`, `fiveBasis`, `salaryUnknown`, `preApril2024`, and `renew` (the renewal plan).

## Deployment and release flow

Every release goes local test → GitHub → Netlify. Netlify serves files as-is because `netlify.toml` sets no build command and publishes the project root.

| Environment | Address | Purpose |
| --- | --- | --- |
| Local | http://localhost:5517 (`python -m http.server`) | Development and testing |
| Source | This GitHub repo, branch `main` | Code, history, proof of authorship |
| Production | [new-ilr-rules-and-calculator.netlify.app](https://new-ilr-rules-and-calculator.netlify.app) | Public site |

**Release steps:**

1. Edit the files and bump the `?v=` version on the CSS and JS links.
2. Test locally in a browser: calculator scenarios, renewal plan, `whoBuiltThis()`.
3. Commit with Git and `git push` to `main` on GitHub.
4. Deploy with `netlify deploy --prod` (or automatically on push once Netlify is linked to the repo).
5. Netlify applies `netlify.toml`: skips the build, publishes the root, returns 404 for project files.
6. Verify the live URL returns 200 for an anonymous visitor and shows the new version.

**Rollback:** in the Netlify dashboard, open Deploys and publish an earlier deploy; or `git revert` the commit and redeploy.

## Security, privacy and ownership

The app stores no user data. All processing runs in the visitor's browser; no answer is sent over the network.

**Privacy controls (verified in code and in the browser):**

- No cookies, `localStorage`, `sessionStorage` or IndexedDB.
- No `fetch`, XHR, beacons, analytics, ads or third-party scripts; the page loads only its own three files.
- Form values exist only in memory and are cleared on refresh or close.
- Netlify may keep standard server logs (IP address, browser type); the privacy section states this.
- User-entered text (the name) is HTML-escaped (`esc()`) before display, preventing script injection.

**Exposure controls:**

- `netlify.toml` returns 404 for `/README.md`, `/netlify.toml`, `/.gitignore` and `/docs/`, so only the website is reachable.
- The site links to no GitHub repo or personal account.
- Netlify Team protection is off for this site only; the team default stays protected.

**Ownership signature (five independent marks):**

1. Header comments in all three files with "Author & Owner: Krishan" and Signature-ID KRISHAN-ILR-2026-7F3A9C.
2. Meta tags: `author`, `copyright`, and `generator` holding the Base64 signature.
3. Body attributes `data-owner` and `data-sig`.
4. An invisible zero-width-character watermark in the footer text that decodes to "Krishan:KRISHAN-ILR-2026-7F3A9C".
5. A "Built by Krishan" console banner.

Anyone can confirm ownership by running `whoBuiltThis()` in the browser console. These marks prove authorship but cannot stop copying; the dated GitHub commit history is the stronger proof.

## Non-functional requirements

| Area | How it is met |
| --- | --- |
| Performance | Three small files (about 19 KB zipped), no framework or images; calculation runs instantly in the browser |
| Availability | Netlify global CDN; no server or database to fail |
| Cost | Free: Netlify free tier and a public GitHub repo |
| Responsiveness | CSS grid with breakpoints at 860 px (form stacks), 600 px (tables shrink) and 480 px (single column) |
| Accuracy of dates | All date maths in UTC to avoid timezone shifts; 29 February rolls to 28 February |
| Accessibility | Labelled form fields, `aria-live` regions for the result and countdown, semantic headings, UK English |
| Browser support | Any modern browser (Chrome, Edge, Safari, Firefox) |
| Cache freshness | Asset links carry a version query (`?v=8`) bumped on each release so visitors get the latest code |
| Print | Print styles hide the header and form, leaving results and advice |
| Maintainability | Rules and thresholds sit in one data array and one constants block at the top of `app.js` |

## Maintenance, assumptions and risks

Rule changes are expected through 2027, so the `RULES` array and constants are the main maintenance points. Watch the [Statement of Changes collection](https://www.gov.uk/government/collections/immigration-rules-statement-of-changes) for new phases.

**Updating the rules:**

1. Edit the thresholds or dates in the constants block, or a card in `RULES`.
2. If logic changes (a new pathway), update `calculate()` and add matching tips in `buildAdvice()`.
3. Bump the `?v=` version on the CSS and JS links in `index.html`.
4. Test locally, commit, push to GitHub, and deploy.

**Assumptions:**

- Rule details come from practitioner summaries of HC 791; the official PDF is linked but was not checked line by line.
- The renewal timings (sponsor prep 120 days, window 90 days) and the £1,035 surcharge are working figures to confirm on GOV.UK.
- "Route start date" equals the start of continuous residence on the route.

**Risks:**

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Sources disagree (£25,000 public-service salary, care-worker test, 28-day window) | Wrong ILR date for some users | Verify against the HC 791 PDF; disclaimer on the page |
| Later phases change the rules | Calculator out of date | Watch Statements of Changes; "Proposed" card flags them |
| Users treat output as legal advice | Wrong decisions | Clear disclaimer and links to regulated advisers |
| Code copied without credit | Loss of attribution | Five-part signature plus dated Git history |

## Testing performed

The app was tested by scripting the form in a real browser on the local server and on the live site. All cases below returned the expected result.

| Case | Inputs | Expected and observed result |
| --- | --- | --- |
| Apply under old rules | Skilled Worker, start 20 Jan 2022 | Window 23 Dec 2026 – 26 Jan 2027, "Apply under the current rules" |
| Transitional protection | Start 10 Mar 2022, expiry 1 Apr 2027 | 5-year basis until expiry, ILR 10 Mar 2027 |
| 10-year route | Start 1 Jun 2023, salary £38,000 | ILR 1 Jun 2033, B2 and salary tips |
| 5-year via salary | Same, salary £60,000 | ILR 1 Jun 2028, 28-day window tip |
| Unchanged route | Global Talent, start 1 Jun 2023 | 3 years, ILR 1 Jun 2026 |
| Blank salary | Start 20 Mar 2024, expiry 14 Apr 2027 | "Enter your salary" tip, no false £0 warnings |
| Pre-April 2024 cohort | Start 20 Mar 2024 | Transitional going-rate tip shown |
| Renewal recommended | Expiry 20 Feb 2027, 10-year route | 5 years + 2 years, surcharge £7,245 |
| Renewal chosen 2 years | Same | 4 renewals of 2 years |
| Planned renewal OK | Expiry 14 Apr 2027, planned 15 Feb 2027 | Inside window, 57 days spare, travel tip |
| Planned renewal late | Planned 20 Apr 2027 | "AFTER your visa expires – too late" |
| Covered / expired / Long Residence | Various | No renewal needed / overstaying warning / not renewable |
| Privacy | Page loaded and calculated | 0 cookies, 0 localStorage entries, no network calls |
| Signature | `whoBuiltThis()` on live site | Owner Krishan, watermark decoded |
| Hidden files | `/README.md`, `/netlify.toml`, `/.gitignore` | 404 on live site |
| Public access | Anonymous request to live URL | 200 OK |
