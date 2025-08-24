import {Page, Locator, expect}  from "@playwright/test";

export class Orders 
{

    page: Page;
    myOrdersPageEntireTable: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.myOrdersPageEntireTable = page.locator("tbody tr");
    }

    async findOrderAndClickViewButton(orderNumber)
    {
        await this.page.locator("tbody").waitFor(); //<--------IMPORTANT MAKE SURE THE TABLE IS LOADED FIRST!!!!!
        const rows = await this.page.locator("tbody tr");
        for(let i=0; i < await rows.count(); ++i)
        {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if(rowOrderId!.includes(orderNumber))
            {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
    }
}
module.exports = {Orders}