# Benifex careers tests

Playwright end-to-end tests for the Benifex careers site.
(c) L Somni

## Requirements

- Node.js (LTS recommended)
- npm

## Install

From the project root, install the npm dependencies and Playwright browsers:

```powershell
npm install
npx playwright install
```

## Run tests

Run the full suite in all configured browsers:

```powershell
npm test
```

Run one browser or a selected pair:

```powershell
npx playwright test --project=chromium
npx playwright test --project=chromium --project=firefox
```

Playwright retries each failing test up to two times. This means a test can run
up to three times total: the initial attempt and two retries.

## Reports

Each test run creates both reports:

- Playwright HTML report: `playwright-report/`
- Extent-style HTML summary: `extent-report/index.html`

Open the Playwright report:

```powershell
npx playwright show-report
```

Open the Extent-style report in Windows:

```powershell
Invoke-Item .\extent-report\index.html
```

## My Project Structure

```text
playwright.config.ts          Standard Playwright settings, retries, browsers, reporters
tests/
  careers-navigation.spec.ts  Homepage-to-Careers navigation test
  seed.spec.ts                Full careers flow using the page object
  careers-non-pom.spec.ts     Same flow in liner fashion, using locators kept in same file.
  careers-list.spec.ts        Checks that multiple vacancies are listed
  pages/
    HomePage.ts               Homepage navigation and Open Roles menu
    CareersPage.ts            Careers page locators and actions
reporters/
  extent-reporter.ts          Generates the Extent-style HTML summary
specs/
  README.md                   How-to and running an installation guide
```

## Locators and page objects

The page-object tests separate homepage navigation (`BenifexHomePage`) from
careers-page actions (`BenifexCareersPage`). The non-page-object test declares
readable locator variables directly in the test for comparison.]


Many thanks
(c) L Somni
laxmi.somni@gmail.com
