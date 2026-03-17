import { Page } from "playwright";
import { BasePage } from "./base.page";

export class InventoryPage extends BasePage {
  static readonly PATH = "/inventory.html";

  private readonly inventoryItems = this.page.locator('[data-test="inventory-item"]');
  private readonly cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  private readonly addToCartButton = this.page.locator('[data-test="add-to-cart"]');

  constructor(page: Page) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    return this.page.url().endsWith(InventoryPage.PATH);
  }

  async openProductByName(name: string): Promise<void> {
    await this.page
      .locator('[data-test="inventory-item-name"]', { hasText: name })
      .click();
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async getItemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async getCartBadgeCount(): Promise<string> {
    return (await this.cartBadge.textContent()) ?? "0";
  }
}
