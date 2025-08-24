const {test, expect} = require("@playwright/test");

test("This is my test", async ({page}) => {

    const SITE = "https://rahulshettyacademy.com/loginpagePractise/";
    
    const dropDown = page.locator("select.form-control");
    const radioButton = page.locator(".radiotextsty");
    const checkBox = page.locator("#terms");
    const handlePopup = page.locator("#okayBtn");

    await page.goto(SITE);
    //DROPDOWN
    await dropDown.selectOption("Consultant")
    //RADIO
    await radioButton.last().click();
    await handlePopup.click();
    //ASSERT RADIO
    await expect(radioButton.last()).toBeChecked(); // Assert The Second (Last) Radio Button is Selected/Checked
    console.log(await radioButton.last().isChecked()); // Returns a boolean value to let you know if it is selected/checked or not

    //CHECKBOX
    //CHECK
    await checkBox.click();
    //ASSERT CHECKED
    await expect(checkBox).toBeChecked();
    //UNCHECK
    await checkBox.uncheck();
    // There is no toBeUnChecked() assertion, you have to use
    //ASSERT UNCHECKED
    expect(await checkBox.isChecked()).toBeFalsy(); // This Returns False which means the test will pass
    //await page.pause();
    
});