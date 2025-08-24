import {Page, Locator, expect}  from "@playwright/test";

export class Dashboard {

    page: Page;
    products: Locator;
    cartLink: Locator;

    constructor(page: Page) 
    {
         this.page = page;
         this.products = page.locator(".card-body");
         this.cartLink = page.locator("[routerlink*='cart']");
    }

    // Dynamic Input of Product Name
    // Add a product to the cart that is sent in from our test
    async searchProduct(productName: string)
    {
        const count = await this.products.count();
        for(let i=0; i<count; ++i)
        {
            if (await this.products.nth(i).locator("b").textContent() === productName) // Locator products starts as card-body then the locators can be CHAINED together!!!
            {
                await this.products.nth(i).locator("text= Add To Cart").click(); // This locator will literally search from the current depth for the text Add to Cart!!!
                break;
            }
        }
    }

    async clickCartLink()
    {
        await this.cartLink.click();
    }

}
module.exports = {Dashboard}