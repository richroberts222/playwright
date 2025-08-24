const {test, expect} = require("@playwright/test");

test("Handle Link Blinking Text", async ({page}) => {
    // NOTE: if you see an attribute called: css=blinkingText --- this means the developer is making the link flash
    const SITE = "https://rahulshettyacademy.com/loginpagePractise/";
    
    const documentLink = page.locator("[href*='documents-request']");
    
    await page.goto(SITE);
    // Validate if Blinking Text attribute is present for the 
    await expect(documentLink).toHaveAttribute("class","blinkingText");

});