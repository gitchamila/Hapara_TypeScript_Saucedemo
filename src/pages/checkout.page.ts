import { Page } from "playwright";
import { BasePage } from "./base.page";
import { CheckoutInfo } from "../types";

export class CheckoutPage extends BasePage {
  static readonly PATH_STEP_ONE = "/checkout-step-one.html";
  static readonly PATH_STEP_TWO = "/checkout-step-two.html";
  static readonly PATH_COMPLETE = "/checkout-complete.html";

  private readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  private readonly continueButton = this.page.locator('[data-test="continue"]');
  private readonly finishButton = this.page.locator('[data-test="finish"]');
  private readonly completeHeader = this.page.locator('[data-test="complete-header"]');

  constructor(page: Page) {
    super(page);
  }

  async isLoadedStepOne(): Promise<boolean> {
    return this.page.url().endsWith(CheckoutPage.PATH_STEP_ONE);
  }

  async isLoadedStepTwo(): Promise<boolean> {
    return this.page.url().endsWith(CheckoutPage.PATH_STEP_TWO);
  }

  async isLoadedComplete(): Promise<boolean> {
    return this.page.url().endsWith(CheckoutPage.PATH_COMPLETE);
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async fillCheckoutInformation(info: CheckoutInfo): Promise<void> {
    await this.page.locator('[data-test="firstName"]').fill(info.firstName);
    await this.page.locator('[data-test="lastName"]').fill(info.lastName);
    await this.page.locator('[data-test="postalCode"]').fill(info.postalCode);
    await this.continueButton.click();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async hasCheckoutCompleteMessage(): Promise<boolean> {
    return this.completeHeader
      .filter({ hasText: "Thank you for your order!" })
      .isVisible();
  }
}
