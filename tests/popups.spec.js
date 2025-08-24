const {test, expect} = require("@playwright/test");

test("Popups in Javascript", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await page.on("dialog",dialog => dialog.accept()); //<--- page.on() captures events by listening. If a popup comes up that step will be notified!
    // Click Cancel instead of Ok on the dialog
    //await page.on("dialog", dialog => dialog.dismiss());
    // Now Lets Trigger a Popup, when it coems up line 5 will be processed!
    await page.locator("#confirmbtn").click();
    
});