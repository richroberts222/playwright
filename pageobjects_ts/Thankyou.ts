import {Page, Locator, expect}  from "@playwright/test";

export class Thankyou
{

    page: Page;
    thankyouPageLabel: Locator;
    thankyouPageOrderHistoryPageLink: Locator;
    thankyouPageOrderNumber: Locator;
    orderId: string = "";

    constructor(page: Page)
    {
        this.page = page;
        this.thankyouPageLabel = page.locator(".hero-primary");
        this.thankyouPageOrderHistoryPageLink = page.locator("label[routerlink*='myorders']");
        this.thankyouPageOrderNumber = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async getOrderNumber()
    {
        const orderId = await this.thankyouPageOrderNumber.textContent(); // Get The Order, Parse it, and Store it into a Variable
        const orderPart = await orderId!.split("|"); //BUG: Potential Bug could end up here if for some reason orderPart is null and there is nothing to split
        const orderNumber = await orderPart[1].trim();
        return orderNumber;
    }

    async clickOrderHistoryPageLink()
    {
        await this.thankyouPageOrderHistoryPageLink.click(); // Click Order History Page Link
    }

    async validateThankYouPageLabel(thankYouLabel)
    {
        await expect(this.thankyouPageLabel).toHaveText(thankYouLabel); // Validate the Thank you for your Order Text is Visible
    }
}
module.exports = {Thankyou}