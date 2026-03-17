# Changelog

- [Added]: Initial TypeScript + Playwright + Cucumber BDD framework scaffolding — package.json, tsconfig.json, cucumber.config.ts, playwright.config.ts, .env.example, .gitignore, .dockerignore (chamilastraker, 2026-03-17)
- [Added]: Environment configuration module (src/config/env.ts) with dotenv, typed config, and shared types (src/types/index.ts) (chamilastraker, 2026-03-17)
- [Added]: Custom Cucumber World (src/support/world.ts) with Playwright browser lifecycle and Before/After hooks (src/support/hooks.ts) with screenshot-on-failure (chamilastraker, 2026-03-17)
- [Added]: Page Object Model — BasePage, LoginPage, InventoryPage, CartPage (with dynamic removeProductByName), CheckoutPage (chamilastraker, 2026-03-17)
- [Added]: Utility modules — structured logger (winston), reusable wait helpers, API request context stub (chamilastraker, 2026-03-17)
- [Added]: Gherkin feature files (login.feature, user_journey.feature) and step definitions (login.steps.ts, user_journey.steps.ts) replicating all Python scenarios (chamilastraker, 2026-03-17)
- [Added]: Test data (data/checkout.json) for checkout flow (chamilastraker, 2026-03-17)
- [Added]: Docker support (Dockerfile, docker-compose.yml) and GitHub Actions CI workflow (.github/workflows/tests.yml) (chamilastraker, 2026-03-17)
- [Added]: Documentation — overview.md with architecture diagrams, framework-setup.md with full setup/run guide, changelog.md (chamilastraker, 2026-03-17)
- [Fixed]: Converted cucumber.config.ts to cucumber.js (CommonJS) for Cucumber CLI compatibility; fixed noViewport to viewport:null for Playwright TS API; removed deprecated publishQuiet option (chamilastraker, 2026-03-17)
- [Added]: Verified full test run — 4 scenarios (28 steps) passing; HTML report generated at reports/cucumber-report.html (chamilastraker, 2026-03-17)
