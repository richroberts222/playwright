const {test, expect} = require('@playwright/test');

test('Validate Page Title', async ({page}) => 
{
    await page.goto("https://www.google.com/");
    console.log("This is the Page Title for Google.com: ", await page.title());
    await expect(page).toHaveTitle("Google");
});