# DemoQA Playwright QA Framework

A scalable Playwright JavaScript quality automation starter framework for https://demoqa.com/.

## Features

- Page Object Model with reusable page classes
- API tests for DemoQA Book Store endpoints
- UI tests for main page and Text Box form
- Regression and smoke tagging with Playwright `--grep`
- GitHub Actions CI workflow
- Reusable test data and modular directory structure

## npm scripts

- `npm test` - run the full Playwright test suite
- `npm run test:ui` - run only UI tests tagged `@ui`
- `npm run test:api` - run only API tests tagged `@api`
- `npm run test:regression` - run regression tests tagged `@regression`
- `npm run test:smoke` - run smoke tests tagged `@smoke`
- `npm run test:headed` - run tests in headed mode
- `npm run test:debug` - open the Playwright debugger
- `npm run report` - show the latest HTML report

## Folder structure

- `tests/pageObjects/` - reusable page models
- `tests/data/` - shared test data fixtures
- `tests/ui/` - UI test suites
- `tests/api/` - API test suites
- `tests/regression/` - regression-focused tests
- `.github/workflows/` - CI pipeline definition

## Running locally

1. Install dependencies:

```bash
npm install
```

2. Run the UI suite:

```bash
npm run test:ui
```

3. Run the smoke suite:

```bash
npm run test:smoke
```

4. Open the report:

```bash
npm run report
```

## Project Structure

DEMOQA1-Project/
├── .github/
│   └── workflows/
│       └── playwright.yml      # GitHub Actions CI pipeline
│
├── Prompts/                    # MCP / AI prompts
│
├── tests/
│   ├── api/                    # API test cases
│   ├── regression/             # Regression suite
│   ├── ui/                     # UI automation tests
│   ├── pageObjects/            # Page Object Model classes
│   ├── data/                   # Test data and fixtures
│   └── example.spec.js
│
├── playwright.config.js        # Playwright configuration
├── package.json                # Dependencies and scripts
├── README.md                   # Project documentation
└── .gitignore


## Created by Christian Otarola using MCP server with Playwright