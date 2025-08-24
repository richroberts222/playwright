const {test, expect} = require("@playwright/test");

test("iFrames", async ({page}) => {
    // NOTE: Frames can be identified in code as 'iframe' or 'frameset' html tags
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    const framesPage = page.frameLocator("#courses-iframe"); // <--- Swtich to the iFrame and Store that page object into a variable framesPage
    await framesPage.locator("li a[href*='lifetime-access']:visible").click(); // <--- This pulls 2 elements one visible the other invisible, Solution is to add :visible
    const textCheck = await framesPage.locator(".text h2").textContent();
    textCheck.split(" ")[1]; // <--- this grabs second element of a variable -- no assertion for it, didn't need to write it atm
});