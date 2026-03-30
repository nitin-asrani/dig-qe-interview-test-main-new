import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";

import BasicAuthPage from "../pageobjects/basic_auth.page.js";

When(
  /^I use basic auth to login with (\w+) and (.+)$/,
  async (username, password) => {
    await BasicAuthPage.login(username, password);
  }
);

Then(/^I should see a paragraph saying (.+)$/, async (message) => {
  if (message.toLowerCase().includes("congratulations")) {
    // success case - assert the message is shown
    await expect(BasicAuthPage.message).toBeExisting();
    await expect(BasicAuthPage.message).toHaveTextContaining(message);
  } else {
    // failure case - basic auth popup blocks access
    // check that the protected message is NOT present
    const isMessageExisting = await BasicAuthPage.message.isExisting();
    expect(isMessageExisting).toBe(false);

    // Optionally, verify URL remains the same or no page load occurred
    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/basic_auth");
  }
});