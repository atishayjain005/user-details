# User Details

A React application with a table and salary pie chart for the existing bundled dataset. The two views support direct navigation, loading, retry, empty states and keyboard access. The chart includes readable values; the table scrolls horizontally on narrow screens.

## Run and validate

Use Node.js 22 and npm:

```sh
npm ci --ignore-scripts
npm start
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

The build includes ESLint checks. There is no separate TypeScript check. Tests cover data validation, request recovery/cancellation, empty responses, navigation history, table semantics and chart alternatives. Chart canvas rendering is checked manually in a browser; component tests mock the canvas wrapper.

## Data and routes

- `/` displays `public/data.json`; `/page-two` displays its salary distribution.
- Records require nonempty `first_name`, `last_name`, and `email` strings, and finite nonnegative numeric `salary` values. Invalid responses show a retry action. Requests time out after 15 seconds and are cancelled on unmount.
- Existing records are unchanged. Their provenance, salary currency and reporting period are unverified. Do not represent this as a real employee/payroll system; verify permission to publish these records before production release.
- There is no backend, editing, authentication or persistence. No API key is required.

## Hosting and release blockers

Build output is `build/`. BrowserRouter requires a static-host fallback to `index.html` for application routes, while real assets including `/data.json` must be served normally. A Netlify-compatible fallback is included; use only existing free infrastructure. No new hosting service is provisioned by this change.

Before production release:

1. Resolve legacy dependency vulnerabilities through a separately scoped tooling migration. The clean install on 29 November 2026 reported 80 findings: 7 critical, 36 high, 23 moderate and 14 low. Do not use a forced audit fix without reviewing breaking changes.
2. Verify dataset provenance and publication rights.
3. Verify the deployed commit, both routes including direct reload, retry behavior, keyboard navigation, readable chart values and 320px layout.

A passing test/build or pushed branch does not establish public deployment. See `docs/improvement-log.md` and the PR for verified state.
