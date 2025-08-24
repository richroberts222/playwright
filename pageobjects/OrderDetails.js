const {expect} = require("@playwright/test");

class OrderDetails
{
    constructor(page)
    {
        this.page = page;
    }

    async validateOrder(orderId)
    {
        const orderIdDetails = await this.page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
    }
}
module.exports = {OrderDetails}