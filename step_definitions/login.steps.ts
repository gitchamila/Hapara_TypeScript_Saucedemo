import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { TestWorld } from "../src/support/world";
import { config } from "../src/config/env";

Given("the user is on the login page", async function (this: TestWorld) {
  await this.loginPage.navigate(config.BASE_URL);
});

When("the user enters valid credentials", async function (this: TestWorld) {
  await this.loginPage.login(config.SAUCE_USERNAME, config.SAUCE_PASSWORD);
});

Then(
  "the user should be redirected to the inventory page",
  async function (this: TestWorld) {
    await this.page.waitForURL("**/inventory.html");
    expect(this.page.url()).toContain("/inventory.html");
  }
);
