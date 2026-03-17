import { Page } from "playwright";
import { BasePage } from "./base.page";

export class CartPage extends BasePage {
  static readonly PATH = "/cart.html";

  private readonly cartItems = this.page.locator('[data-test="inventory-item"]');
  private readonly continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
  private readonly cartLink = this.page.locator('[data-test="shopping-cart-link"]');
  private readonly checkoutButton = this.page.locator('[data-test="checkout"]');

  constructor(page: Page) {
    super(page);
  }

  async isLoaded(): Promise<boolean> {
    return this.page.url().endsWith(CartPage.PATH);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async hasProduct(name: string): Promise<boolean> {
    return this.page
      .locator('[data-test="inventory-item-name"]', { hasText: name })
      .isVisible();
  }

  async getProductQuantity(name: string): Promise<number> {
    const item = this.cartItems.filter({
      has: this.page.locator('[data-test="inventory-item-name"]', { hasText: name }),
    });
    const text = await item.locator('[data-test="item-quantity"]').textContent();
    return parseInt(text ?? "0", 10);
  }

  async removeProductByName(name: string): Promise<void> {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async isContinueShoppingVisible(): Promise<boolean> {
    return this.continueShoppingButton.isVisible();
  }

  async isCheckoutVisible(): Promise<boolean> {
    return this.checkoutButton.isVisible();
  }
}
