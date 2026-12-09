# SauceDemo UI Test Automation

Automated UI tests for https://www.saucedemo.com, written with Playwright and TypeScript.

## What is tested
- Valid user can log in and lands on the inventory page

Planned: wrong password error, locked-out user, add item to cart.

## Project layout
- `tests/`  test files (`*.spec.ts`)
- `playwright.config.ts`  Playwright settings

## How to run
```
npm install
npx playwright install chromium
npx playwright test --project=chromium
```

Run with the browser visible:
```
npx playwright test --project=chromium --headed
```

## Behind a corporate proxy
If browser download fails with a certificate error, set this first:
```
$env:NODE_USE_SYSTEM_CA="1"
```

## Tools
Playwright, TypeScript, Node.js
