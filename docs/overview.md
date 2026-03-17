# Documentation Overview

Index of all project documentation for the SauceDemo Playwright + TypeScript + Cucumber BDD framework.

## Documents

| Document | Description |
|---|---|
| [Framework Setup](framework-setup.md) | Full setup guide: folder structure, environment variables, running tests, Docker, CI |
| [Changelog](changelog.md) | Chronological log of all changes to the codebase |

## Architecture Diagram

```mermaid
flowchart TD
    Features["Feature Files (Gherkin)"] --> StepDefs["Step Definitions"]
    StepDefs --> World["Custom World (Playwright lifecycle)"]
    StepDefs --> POM["Page Objects"]
    POM --> Playwright["Playwright Browser API"]
    World --> Playwright
    Config["Environment Config"] --> World
    Config --> StepDefs
    Utils["Utils (logger, waits, api)"] --> StepDefs
    Utils --> POM
```

## User Journey Flow

```mermaid
flowchart LR
    Login[Login Page] --> Inventory[Inventory Page]
    Inventory -->|Click product| ProductA[Product Detail A]
    ProductA -->|Add to cart| Inventory2[Back to Inventory]
    Inventory2 -->|Click product| ProductB[Product Detail B]
    ProductB -->|Add to cart| Cart[Cart Page]
    Cart -->|Checkout| Step1[Checkout Step 1]
    Step1 -->|Fill info| Step2[Checkout Step 2]
    Step2 -->|Finish| Complete[Order Complete]
```
