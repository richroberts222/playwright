const {test, expect} = require("@playwright/test");

test("Browser Context Validating Error Login", async ({page}) =>
    {
        const userName = page.locator("#userEmail");
        const password = page.locator("#userPassword");
        const signIn = page.locator("[value='Login']");
        const cards = page.locator(".card-body b");

        const SITE = "https://rahulshettyacademy.com/client";
        const USERNAME = "richard.roberts1977@yahoo.com";
        const PASSWORD = "G0dlovesme";

        await page.goto(SITE);
        await userName.fill(USERNAME);
        await password.fill(PASSWORD);
        await signIn.click();
        //await page.waitForLoadState('networkidle');
        await cards.first().waitFor(); 
        const titles = await cards.allTextContents();
        console.log(titles);

    });