import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { TestWorld } from "../src/support/world";
import * as checkoutData from "../data/checkout.json";

Given("the user is on the inventory page", async function (this: TestWorld) {
  const loaded = await this.inventoryPage.isLoaded();
  expect(loaded).toBeTruthy();
});

When("the user opens the {string} product and adds it to the cart",
  async function (this: TestWorld, productName: string) {
    await this.inventoryPage.openProductByName(productName);
    await this.inventoryPage.addToCart();
  }
);

Then("the user can see {string} in the cart with quantity {int}",
  async function (this: TestWorld, productName: string, quantity: number) {
    await this.cartPage.goToCart();
    const loaded = await this.cartPage.isLoaded();
    expect(loaded).toBeTruthy();

    const hasProduct = await this.cartPage.hasProduct(productName);
    expect(hasProduct).toBeTruthy();

    const actualQty = await this.cartPage.getProductQuantity(productName);
    expect(actualQty).toBe(quantity);
  }
);

When(
  "the user removes {string} from the cart",
  async function (this: TestWorld, productName: string) {
    await this.cartPage.removeProductByName(productName);
  }
);

Then("the user can continue shopping", async function (this: TestWorld) {
  await this.cartPage.continueShopping();
});

When("the user continues shopping", async function (this: TestWorld) {
  await this.cartPage.continueShopping();
});

When(
  "the user proceeds to checkout and fills the checkout information",
  async function (this: TestWorld) {
    await this.checkoutPage.checkout();
    const stepOne = await this.checkoutPage.isLoadedStepOne();
    expect(stepOne).toBeTruthy();

    await this.checkoutPage.fillCheckoutInformation({
      firstName: checkoutData.firstName,
      lastName: checkoutData.lastName,
      postalCode: checkoutData.postalCode,
    });

    const stepTwo = await this.checkoutPage.isLoadedStepTwo();
    expect(stepTwo).toBeTruthy();
  }
);

Then(
  "the user has finished the checkout process",
  async function (this: TestWorld) {
    await this.checkoutPage.finishCheckout();
    const complete = await this.checkoutPage.isLoadedComplete();
    expect(complete).toBeTruthy();

    const hasMessage = await this.checkoutPage.hasCheckoutCompleteMessage();
    expect(hasMessage).toBeTruthy();
  }
);
