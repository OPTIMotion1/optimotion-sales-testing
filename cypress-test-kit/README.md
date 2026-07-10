# Optimotion Sales App — Cypress Test Kit

Functional/UI test automation for https://sales.optimotion.in/home

## 1. Setup

```bash
cd cypress-test-kit
npm install
npm install --save-dev cypress-mochawesome-reporter mochawesome mochawesome-merge
```

Copy the env template and fill in your real test credentials:

```bash
cp cypress.env.json.example cypress.env.json
```
Edit `cypress.env.json` with your actual `testUsername` / `testPassword`.
This file is gitignored — never commit real credentials.

## 2. Before writing real assertions

The selectors in the spec files (`input[name="username"]`, `button:contains("Login")`, etc.)
are **guesses**. Before running for real:

1. Open https://sales.optimotion.in/home in Chrome.
2. Right-click each field/button → Inspect.
3. Look for a stable attribute: `data-testid`, `id`, or `name`. Avoid relying on
   CSS classes that look auto-generated (e.g. `css-1x2y3z`).
4. Replace the placeholder selectors in:
   - `cypress/support/commands.js` (login)
   - `cypress/e2e/login.cy.js`
   - `cypress/e2e/navigation.cy.js`
   - `cypress/e2e/salesForm.cy.js`

## 3. Run tests

```bash
npm run cy:open      # interactive mode - good while building/debugging tests
npm run cy:run        # headless - generates the HTML report
```

## 4. Get your report

After `npm run cy:run`, an HTML report is generated at:
```
cypress/reports/html/index.html
```
Open that file in a browser — it has pass/fail counts, screenshots of failures,
and a chart, which you can screenshot or export for your submission.

Cypress also auto-saves:
- `cypress/screenshots/` — screenshot for every failed test
- `cypress/videos/` — full video of each spec run

## 5. Update the tracker as you go

Use `Optimotion_Sales_App_Test_Tracker.xlsx` (provided separately) to log
Pass/Fail/Blocked status, actual results, and bug references for every test
case — this is what you submit alongside (or instead of) the raw HTML report.

## 6. Where to keep records (suggested)

| What | Where |
|---|---|
| Test code (this folder) | A Git repo (GitHub/GitLab/Bitbucket) — private repo if the app is internal |
| Test case status + bugs | The Excel tracker, kept in the same repo or a shared Google Sheet/OneDrive for non-technical stakeholders |
| Execution evidence (HTML report, screenshots, videos) | Commit to repo under `cypress/reports/` (remove from .gitignore if you want history) OR attach to your report email/ticket each run |
| Bug details | Your team's bug tracker (Jira/Trello/etc.) if you have one — reference the Bug ID in the tracker's last column |

If you don't have a Git repo yet, the simplest path: create a free private
GitHub repo, push this whole `cypress-test-kit` folder to it, and keep the
Excel tracker in the same repo (or a synced Google Sheet so it's editable
from anywhere).
