import { Before, After, Status } from "@cucumber/cucumber";
import { TestWorld } from "./world";

Before(async function (this: TestWorld) {
  await this.launchBrowser();
});

After(async function (this: TestWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.screenshotOnFailure(
      scenario.pickle.name
    );
    if (screenshot) {
      this.attach(screenshot, "image/png");
    }
  }
  await this.teardown();
});
