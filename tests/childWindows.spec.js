const {test, expect} = require("@playwright/test");

test("Handle Child Window", async ({browser}) => {
    // NOTE: if you see an attribute called: css=blinkingText --- this means the developer is making the link flash
    const SITE = "https://rahulshettyacademy.com/loginpagePractise/";
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(SITE);
    
    const userName = page.locator("#username");
    const documentLink = page.locator("[href*='documents-request']");
    
    //Before clicking the link, you must give playwright knowledge of a new page that will open. so you have ({page}) but now a new one is ready to open
    
    const [newPage,newPage2] = await Promise.all( //Both of these commands must be executed in parallel and so the Promise.all takes the array of promises to ensure they are executed.
    [ // [newPage] is an array, so if more than one window is open it can be handled as such.
    // newPage2 is not used, but it could be used if there was a parent and two child pages.
        context.waitForEvent('page'), // Listen for any new pages getting open in the background.
        documentLink.click(), // new page is opened  
    ])
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    // THe Console Output will be: 
    // Please email us at mentor@rahulshettyacademy.com with below template to receive response

    //TASK: Split the console output to only capture 'rahulshettyacademy' then Enter it into the Username Field
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    console.log(domain);
    
    // Switch back over to the parent page using [page]
    await userName.fill(domain);
    //await page.pause();
    console.log(await userName.textContent());
    
});