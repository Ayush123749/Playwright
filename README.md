# Playwright QA Pipeline Approach

A Playwright + TypeScript project that validates a data table UI by running end-to-end tests against a local static server.

## Tech Stack

- [Playwright](https://playwright.dev/) — browser automation and E2E testing
- [TypeScript](https://www.typescriptlang.org/) — typed test code
- Node.js — local static server (`test/server.js`) for serving test assets

## Prerequisites

- Node.js >= 18
- npm

## Installation

```bash
npm install
npx playwright install chromium
```

## Project Structure

```
.
├── playwright.config.ts          # Playwright test configuration
├── package.json
├── tsconfig.json
├── test/
│   ├── server.js                 # Local static HTTP server (port 3000)
│   ├── data-validation.spec.ts   # Playwright test suite
│   └── public/
│       ├── index.html            # Data table page under test
│       └── data.json             # Sample data (25 records)
├── playwright-report/            # HTML test reports
└── test-results/                 # Test artifacts
```

## Running the Local Server

```bash
node test/server.js
```

Server starts at `http://127.0.0.1:3000`.

## Running Tests

```bash
npx playwright test
```

Run in headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

## Test Coverage

- Page title validation
- Exact row count assertion (25 records)
- Name format validation (letters and spaces only)
- Email presence and non-null checks
- Email format validation
