import {Page, Locator, expect}  from "@playwright/test";

export class Cart
{

    page: Page;
    cartProductTitleText: Locator;
    cartCheckoutButton: Locator;

    constructor(page)
    {
        this.page = page;
        this.cartProductTitleText = page.locator(".cartSection h3");
        this.cartCheckoutButton = page.locator("[class*='subtotal'] button");
    }

    async clickCartCheckoutButton()
    {
        await this.cartCheckoutButton.click();
    }

    async validateProductNameText(productName: string)
    {
        await expect(this.cartProductTitleText).toContainText(productName);  // Assert the item was added to the cart
    }


}
module.exports = {Cart}