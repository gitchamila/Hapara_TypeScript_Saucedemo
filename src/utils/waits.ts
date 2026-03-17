import { Page } from "playwright";

export async function waitForUrlPath(
  page: Page,
  path: string,
  timeout = 10_000
): Promise<void> {
  await page.waitForURL(`**${path}`, { timeout });
}

export async function waitForVisible(
  page: Page,
  selector: string,
  timeout = 10_000
): Promise<void> {
  await page.locator(selector).waitFor({ state: "visible", timeout });
}

export async function waitForHidden(
  page: Page,
  selector: string,
  timeout = 10_000
): Promise<void> {
  await page.locator(selector).waitFor({ state: "hidden", timeout });
}
