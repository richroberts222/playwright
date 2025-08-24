const { test, expect } = require("@playwright/test");

test("Calendar Object Test", async ({ page }) => {
    const month = "6"; // This string needs to be converted to Integer so wrap it in the Number() function
    const day = "15";
    const year = "2027";

    // Open the Site
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers/");
    
    // Year
    await page.locator(".react-date-picker__inputGroup").click(); // Parent Picker
    await page.locator(".react-calendar__navigation__label").click(); // Click Year at Top Middle of Picker
    await page.locator(".react-calendar__navigation__label").click(); // Clicking again to get to the Year Menu (Same Click different result)
    await page.getByText(year).click(); // Click the right year by scanning the entire page for the year
    
    // Month
    // The Data input is numeric as 6, but the Calendar object is a string as June
    // Get the locator that encapsulates all of the months.
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month) - 1).click(); // We want month-1 because 0=Jan,1=Feb,2=Mar,3=Apr,4=May,5=Jun..etc Month of Jun is 6 but array forces it to 5
    
    // Day by XPath
    await page.locator("//abbr[text()='" + day + "']").click();
    
    // Assert the Correct Date
    // Rahul's Solution
    const expectedList = [month, day, year];
    const inputs = await page.locator(".react-date-picker__inputGroup input");
    for (let i=0; i<inputs.length; i++)
    {
        const value = inputs[i].getAttribute("value");
        expect(value).toEqual(expectedList[index]);
    }

    // Rich's Solution
    // const unparsedDate = await page.locator("input[type='date']").getAttribute("value");
    // const dateParsed = unparsedDate.split("-");
    // const yearParsed = dateParsed[0];
    // const monthParsed = parseInt(dateParsed[1], 10).toString(); // Convert to number and then back to string without leading zero
    // const dayParsed = dateParsed[2];

    // await expect(yearParsed).toBe(year);
    // await expect(monthParsed).toBe(month);
    // await expect(dayParsed).toBe(day);
});
