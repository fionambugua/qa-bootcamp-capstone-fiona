# Toolshop Release 2.4 — QA Capstone

## Project Overview

This project focuses on quality assurance testing for the Toolshop Release 2.4 product discovery features.

The goal is to verify that shoppers can search for products, filter products by category and price, combine filters, sort results, and navigate through paginated results.

Testing covers the live Toolshop website and its documented API using manual testing and automated tests.

## Features Under Test

- Product search by name.
- Category filtering.
- Price range filtering.
- Combined category and price filters.
- Sorting products by name and price.
- Pagination of filtered results.
- Clear feedback when a search returns no products.

## Technology Stack

- **Language:** TypeScript
- **Automation framework:** Playwright
- **Runtime:** Node.js
- **Package manager:** npm
- **Testing approach:** UI testing, API testing and exploratory testing
- **Version control:** Git and GitHub

## Project Structure

```text
qa-bootcamp-capstone-fiona/
│
├── docs/
│   └── test-plan.md
│
├── pages/
│   └── SearchPage.ts
│
├── tests/
│   ├── smoke.spec.ts
│   ├── TS-01-product-search.spec.ts
│   ├── TS-03-category-filter.spec.ts
│   ├── TS-04-price-filter.spec.ts
│   └── TS-08-combined-filters.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

*Note: The structure above reflects the current project files.*

## Prerequisites

Before setting up the project, ensure you have:

- Node.js installed.
- npm installed.
- Git installed.
- A code editor such as Visual Studio Code.

Verify your installations:

```bash
node --version
npm --version
git --version
```

## Installation and Setup

### 1. Clone the repository

Replace the placeholder below with the actual GitHub repository URL:

```bash
git clone https://github.com/fionambugua/qa-bootcamp-capstone-fiona.git
```

Navigate into the project directory:

```bash
cd qa-bootcamp-capstone-fiona
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browser

```bash
npx playwright install chromium
```

### 4. Configure the environment

The project uses the Toolshop website as its base URL.

The Playwright configuration uses:

```typescript
baseURL: process.env.TOOLSHOP_URL ?? "https://practicesoftwaretesting.com"
```

The default URL works without additional configuration.

To use a different environment, create a `.env` file in the project root:

```env
TOOLSHOP_URL=https://practicesoftwaretesting.com
```

Do not commit secrets or sensitive environment variables.

## Running the Tests

### Run the complete test suite

```bash
npm test
```

### Run a specific test

For example:

```bash
npx playwright test tests/TS-01-product-search.spec.ts
```

```bash
npx playwright test tests/TS-03-category-filter.spec.ts
```

```bash
npx playwright test tests/TS-04-price-filter.spec.ts
```

```bash
npx playwright test tests/TS-08-combined-filters.spec.ts
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests with one worker

```bash
npx playwright test --workers=1
```

## Test Coverage

| Test ID | Scenario | Test Type | Current Status |
|---|---|---|---|
| TS-01 | Search using a valid product name | UI | Passed — Automated |
| TS-02 | Search with no matching product | UI | Manually verified |
| TS-03 | Filter products by category | API | Passed — Automated |
| TS-04 | Filter products by price range | API | Passed — Automated |
| TS-05 | Include products at price boundaries | API | Pending |
| TS-06 | Sort products by name ascending | UI/API | Pending |
| TS-07 | Sort products by price descending | UI/API | Pending |
| TS-08 | Combine category and price filters | API | Passed — Automated |
| TS-09 | Navigate through filtered results | API | Pending |

For detailed scenarios, assumptions, risks and execution evidence, refer to [`docs/test-plan.md`](docs/test-plan.md).

## Page Object Model

The project uses the Page Object Model to keep UI interactions separate from test assertions.

`pages/SearchPage.ts` contains the search page locators and reusable actions, including:

- Opening the product page.
- Entering a search term.
- Submitting a search.
- Waiting for search results.

This approach improves test readability and reduces duplication.

## Known Limitations

- TS-02 has been manually checked, but UI automation is not yet complete.
- TS-05, TS-06, TS-07 and TS-09 still require execution.
- API product-name search support has not been verified.
- Tests use a live environment, so product availability, prices and catalogue data may change.

These limitations should be considered when assessing release confidence.

## Test Documentation

Project documentation is maintained in the `docs/` directory:

- `test-plan.md` — scope, assumptions, risks, scenarios, test data and execution results.

## Quality Assurance Approach

Testing follows a risk-based approach:

1. Understand the release requirements and clarify expected behaviour.
2. Identify risks and prioritise test scenarios.
3. Explore the application manually before automating.
4. Automate stable, repeatable scenarios.
5. Validate API responses and UI behaviour.
6. Record test results, observations and defects.
7. Review test evidence before making a release recommendation.

## Release Recommendation

The final release recommendation will be based on:

- Execution results for in-scope scenarios.
- Defect severity and impact.
- Search, filtering and sorting accuracy.
- Test automation results.
- Known limitations and outstanding risks.

A final recommendation will be documented after the planned testing and CI verification are complete.

---

**Project:** Toolshop Release 2.4 QA Capstone
**Testing Framework:** Playwright
**Language:** TypeScript