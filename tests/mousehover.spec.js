const {test, expect} = require("@playwright/test");

test("Hover with Mouse", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await page.locator("#mousehover").hover();
});