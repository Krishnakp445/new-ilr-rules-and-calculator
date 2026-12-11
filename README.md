# UK ILR Changes 2027 – Rules Comparison & ILR Date Calculator

© 2026 Krishan. All rights reserved. Signature-ID: `KRISHAN-ILR-2026-7F3A9C`

**Live site:** https://new-ilr-rules-and-calculator.netlify.app

**Design document:** [High-Level Design (HLD)](docs/HLD.md) ([PDF](docs/HLD.pdf)) – architecture, application flow, calculation logic, deployment.

A static website (plain HTML/CSS/JS, no build step, no backend) that shows:

1. **Top half** – current ILR rules vs. the Earned Settlement rules from **27 January 2027** (Statement of Changes HC 791).
2. **Bottom half** – an ILR date calculator (current-rules date, new-rules date, transitional protection, 28-day windows, timeline).
3. **Visa renewal plan** – when the sponsor should start the renewal (CoS), the application window, how many years to renew for (recommended or chosen, max 5 per Skilled Worker grant), how many renewals are needed before ILR, and the estimated health surcharge.
4. **Advice section** – personalised tips based on the inputs (deadlines, salary, English B2, absences, public funds, debts, sponsor risk).

**Privacy:** we do not store any user data. All calculation happens in the visitor's browser; nothing is sent anywhere, and the site uses no cookies, local storage, accounts or analytics. (Netlify, the host, may keep standard server logs.)

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout |
| `styles.css` | Styling (responsive) |
| `app.js` | Rules data, calculator, advice engine, ownership signature |

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000

## Deploy for free

**Netlify Drop (easiest, no account setup needed beyond sign-in):**
go to https://app.netlify.com/drop and drag the `ilr-website` folder onto the page.

**GitHub Pages:**
1. Create a new public repository on GitHub and upload `index.html`, `styles.css`, `app.js`, `README.md`.
2. Repository → Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
3. Your site appears at `https://<username>.github.io/<repo>/` within a minute or two.

**Cloudflare Pages / Vercel:** create a project, connect the repo (or upload the folder), framework preset “None”, build command empty, output directory `/`.

## Ownership signature (Krishan)

The code carries several independent authorship marks:

1. **Header comments** in `index.html`, `styles.css`, `app.js` (`/*! ... */` comments survive most minifiers).
2. **Meta tags**: `author`, `copyright`, and `generator` containing the Base64 signature `S1JJU0hBTi1JTFItMjAyNi03RjNBOUM=` (decodes to `KRISHAN-ILR-2026-7F3A9C`).
3. **Body attributes**: `data-owner="krishan"` and `data-sig`.
4. **Invisible watermark**: the footer text has `Krishan:KRISHAN-ILR-2026-7F3A9C` hidden inside it as zero-width characters. Copying the footer text copies the watermark too.
5. **Console banner** "Built by Krishan" when the page loads.

To verify ownership on any deployed copy, open the browser console (F12) and run:

```js
whoBuiltThis()
```

It returns the owner, the signature ID, the decoded Base64 value and the decoded hidden watermark.

> Note: these marks prove authorship, but nothing in client-side code can stop someone determined from removing them. Keep this repository (with its commit history) as your proof of original authorship.

## Updating the rules

All rule text lives in the `RULES` array and the thresholds (`HIGH_SALARY`, `PUBLIC_SALARY`, `RULE_DATE`, `B2_DATE`) at the top of `app.js`. When the Home Office publishes later Earned Settlement phases, edit those values.

## Disclaimer

General information only, not legal advice. Rules are based on HC 791 (laid 10 Dec 2026) as reported by practitioners; verify against the official Immigration Rules on GOV.UK.
