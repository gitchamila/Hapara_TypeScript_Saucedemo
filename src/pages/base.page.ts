import { Page } from "playwright";

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: "domcontentloaded" });
  }

  async waitForUrlContains(path: string, timeout = 10_000): Promise<void> {
    await this.page.waitForURL(`**${path}`, { timeout });
  }

  async currentUrl(): Promise<string> {
    return this.page.url();
  }
}
