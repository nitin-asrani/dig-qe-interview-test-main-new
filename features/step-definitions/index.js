import { Given, When, Then } from "@wdio/cucumber-framework";
import Page from "../pageobjects/page.js";
const index = new Page();

Given(/^I am on the (.+) page$/, async (page) => {
  await index.open(page);
});

Given("I am at the index page", async function () {
  await index.open();
});

When(/^I click the (.+) link$/, async function (page) {
  this.page = page;
  await index.click(page);
});

Then("I should be directed to the selected page", async function () {
  // Get current URL
  const currentUrl = await browser.getUrl();
  
  // Get the expected path from Page object
  const expectedPath = index.paths[this.page];
  
  // Build the full expected URL
  const expectedUrl = `https://the-internet.herokuapp.com/${expectedPath}`;
  
  // Log URLs for debugging
  console.log(`Current URL: ${currentUrl}`);
  console.log(`Expected URL: ${expectedUrl}`);
  
  // If the page is "Notification Messages", check using contains
  if (this.page === "Notification Messages") {
    expect(currentUrl).toContain(expectedPath);
  } else {
    expect(currentUrl).toBe(expectedUrl);
  }
});