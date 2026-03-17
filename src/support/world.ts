import { World, IWorldOptions, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from "playwright";
import { config } from "../config/env";
import { LoginPage } from "../pages/login.page";
import { InventoryPage } from "../pages/inventory.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { logger } from "../utils/logger";

const BROWSER_MAP = { chromium, firefox, webkit } as const;

export class TestWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async launchBrowser(): Promise<void> {
    const launcher = BROWSER_MAP[config.BROWSER];
    this.browser = await launcher.launch({
      headless: config.HEADLESS,
      args: ["--start-maximized"],
    });
    this.context = await this.browser.newContext({ viewport: null });
    this.page = await this.context.newPage();
    logger.info(`Browser launched: ${config.BROWSER} (headless=${config.HEADLESS})`);

    this.loginPage = new LoginPage(this.page);
    this.inventoryPage = new InventoryPage(this.page);
    this.cartPage = new CartPage(this.page);
    this.checkoutPage = new CheckoutPage(this.page);
  }

  async teardown(): Promise<void> {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
    logger.info("Browser closed");
  }

  async screenshotOnFailure(scenarioName: string): Promise<Buffer | undefined> {
    if (!this.page) return undefined;
    const screenshot = await this.page.screenshot({
      fullPage: true,
    });
    logger.warn(`Screenshot captured for failed scenario: ${scenarioName}`);
    return screenshot;
  }
}

setWorldConstructor(TestWorld);
