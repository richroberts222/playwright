const {test, expect} = require('@playwright/test');

test('Validate Error for Invalid SignIn Credentials', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator("#username");
    const password = page.locator("[type='password']");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await userName.fill("rahulshetty");
    await password.fill("learning");
    await signIn.click();
    // This is the CSS that shows up when the Invalid Error message comes up for a second
    // This displays the error message to the console using the textContent() method
    console.log(await page.locator("[style*='block']").textContent()); 
    // The error take a while to come up, and Playwright does not need waits like selenium in place
    // The expect is the assertion to check if the text is contained in the error message. Only the substring "Incorrect" is needed
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("learning");
    await signIn.click();
    //console.log(await cardTitles.nth(0).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});