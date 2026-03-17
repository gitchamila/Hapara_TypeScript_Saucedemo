# SauceDemo — Playwright + TypeScript + Cucumber BDD

Automated end-to-end BDD tests for [SauceDemo](https://www.saucedemo.com) using **TypeScript**, **Playwright**, **Cucumber** (Gherkin), and the **Page Object Model** pattern.

Rebuilt from the [Python reference project](https://github.com/gitchamila/Enable_Automation_Assessment) with improved architecture, type safety, and scalability.

## Test Scenarios

**Login:** Verify successful login with valid credentials.

**User Journey:** Login > Open product > Add to cart > Continue shopping > Add second product > View cart > Checkout > Complete order.

## Quick Start

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium

# Copy environment config
cp .env.example .env

# Run all @working tests
npm run test:working

# Run with browser visible
npm run test:headed

# Run and generate HTML report
npm run test:report
```

## Docker

```bash
docker compose up --build
```

## Documentation

See [docs/overview.md](docs/overview.md) for full documentation index, architecture diagrams, and setup guide.

## Tech Stack

- **TypeScript** — Type-safe test code
- **Playwright** — Cross-browser automation
- **@cucumber/cucumber** — BDD layer (Gherkin feature files + step definitions)
- **Winston** — Structured logging
- **Docker** — Containerised test execution
- **GitHub Actions** — CI pipeline
