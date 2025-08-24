const {test, expect} = require("@playwright/test");

test("Popups", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("http://www.google.com");
    await page.goBack(); //<-- Back to Rahul Website
    await page.goForward(); //<-- Back to Google

});