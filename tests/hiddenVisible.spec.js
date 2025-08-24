const {test, expect} = require("@playwright/test");

test("Visible and Hidden Elements", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible(); // <--- Check it is Visible
    await page.locator("#hide-textbox").click(); // <--- Put back in Invisible mode
    await expect(page.locator("#displayed-text")).toBeHidden(); // <--- Check to make sure it is now Hidden
});