# Framework Setup Guide

## Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- npm
- (Optional) Docker & Docker Compose

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium

# Copy and configure environment variables
cp .env.example .env
```

## Project Structure

```
saucedemo_TypeScript/
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── cucumber.config.ts              # Cucumber runner configuration
├── playwright.config.ts            # Playwright config (for standalone runs)
├── .env.example                    # Environment variable template
├── src/
│   ├── pages/                      # Page Object Model
│   │   ├── base.page.ts            # Abstract base with common helpers
│   │   ├── login.page.ts           # Login page interactions
│   │   ├── inventory.page.ts       # Product listing and detail
│   │   ├── cart.page.ts            # Shopping cart
│   │   └── checkout.page.ts        # Checkout flow (step 1, 2, complete)
│   ├── support/                    # Cucumber lifecycle
│   │   ├── world.ts                # Custom World (browser, context, page, POMs)
│   │   └── hooks.ts                # Before/After hooks
│   ├── config/
│   │   ├── env.ts                  # Environment variable loader
│   │   └── index.ts                # Re-export
│   ├── utils/
│   │   ├── logger.ts               # Structured logging (winston)
│   │   ├── waits.ts                # Reusable wait helpers
│   │   └── api.ts                  # API request context (for future API tests)
│   └── types/
│       └── index.ts                # Shared TypeScript types
├── features/                       # Gherkin feature files
│   ├── login.feature
│   └── user_journey.feature
├── step_definitions/               # Step implementations
│   ├── login.steps.ts
│   └── user_journey.steps.ts
├── data/                           # Test data
│   └── checkout.json
├── reports/                        # Generated reports (git-ignored)
├── docs/                           # Documentation
├── Dockerfile
├── docker-compose.yml
└── .github/workflows/tests.yml     # CI pipeline
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `BASE_URL` | `https://www.saucedemo.com` | Application URL |
| `SAUCE_USERNAME` | `standard_user` | Login username |
| `SAUCE_PASSWORD` | `secret_sauce` | Login password |
| `BROWSER` | `chromium` | Browser engine (chromium, firefox, webkit) |
| `HEADLESS` | `true` | Run headless or headed |
| `LOG_LEVEL` | `info` | Logging level (debug, info, warn, error) |

## Running Tests

### Local

```bash
# Run all tests
npm test

# Run tests with a specific tag
npm run test:working

# Run regression suite
npm run test:regression

# Run with browser visible
npm run test:headed

# Run in parallel (2 workers)
npm run test:parallel

# Run and generate HTML report
npm run test:report

# Filter by any tag
npx cucumber-js --tags "@cart"
```

### Docker

```bash
# Build and run @working tests (default)
docker compose up --build

# Override command for all tests
docker run --rm --env-file .env saucedemo-tests npx cucumber-js

# Override for specific tags
docker run --rm --env-file .env saucedemo-tests npx cucumber-js --tags "@regression"
```

## Reports

After running `npm run test:report`, open `reports/cucumber-report.html` in your browser.

In Docker, the report is available on the host via the volume mount defined in `docker-compose.yml`.

In GitHub Actions, download the **test-report** artifact from the workflow run page.

## Adding New Tests

### 1. Create a feature file

Add a `.feature` file in `features/` using Gherkin syntax. Use appropriate tags for filtering.

### 2. Implement step definitions

Create or extend a file in `step_definitions/`. Import `TestWorld` for access to page objects and the Playwright page.

### 3. Add page objects (if needed)

Create a new class in `src/pages/` extending `BasePage`. Encapsulate all locators and interactions for the page.

### 4. Add test data (if needed)

Place JSON data files in `data/` and import them from step definitions.

## Page Object Model

```mermaid
classDiagram
    BasePage <|-- LoginPage
    BasePage <|-- InventoryPage
    BasePage <|-- CartPage
    BasePage <|-- CheckoutPage
    class BasePage {
        #page: Page
        +navigate(url)
        +waitForUrlContains(path)
        +currentUrl()
    }
    class LoginPage {
        +login(username, password)
        +getErrorMessage()
        +isErrorVisible()
    }
    class InventoryPage {
        +isLoaded()
        +openProductByName(name)
        +addToCart()
        +getItemCount()
        +getCartBadgeCount()
    }
    class CartPage {
        +isLoaded()
        +goToCart()
        +hasProduct(name)
        +getProductQuantity(name)
        +removeProductByName(name)
        +continueShopping()
        +isContinueShoppingVisible()
        +isCheckoutVisible()
    }
    class CheckoutPage {
        +checkout()
        +isLoadedStepOne()
        +isLoadedStepTwo()
        +isLoadedComplete()
        +fillCheckoutInformation(info)
        +finishCheckout()
        +hasCheckoutCompleteMessage()
    }
```
