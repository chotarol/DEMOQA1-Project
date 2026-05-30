
# Short version
Create a scalable Playwright JavaScript QA framework for https://demoqa.com/ with API, UI, and Regression tests. Use Page Object Model, test tags, reusable test data, npm scripts, GitHub Actions CI, and README documentation. Generate the folder structure and all starter files.

Create the following using Playwright MCP:
1. "test": "npx playwright test",
2. "test:ui": "npx playwright test --grep @ui",
3. "test:api": "npx playwright test --grep @api",
4. "test:regression": "npx playwright test --grep @regression",
5. "test:smoke": "npx playwright test --grep @smoke",
6. "test:headed": "npx playwright test --headed",
7. "test:debug": "npx playwright test --debug",
8. "report": "npx playwright show-report"