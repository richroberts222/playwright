import {Page, Locator, expect}  from "@playwright/test";

export class OrderDetails
{

    page: Page;

    constructor(page)
    {
        this.page = page;
    }

    async validateOrder(orderId: string)
    {
        let orderIdDetails = await this.page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails!)).toBeTruthy();
    }
}
module.exports = {OrderDetails}