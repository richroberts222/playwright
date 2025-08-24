import {Page, Locator, expect}  from "@playwright/test";

export class Checkout
{

    page: Page;
    checkoutProductTitleText: Locator;
    checkoutPageCCNum: Locator;
    checkoutPageCCExpMonth: Locator;
    checkoutPageCCExpYear: Locator;
    checkoutPageCC_CVV: Locator;
    checkoutPageCCName: Locator;
    checkoutPageApplyCouponTextbox: Locator;
    checkoutPageApplyCouponButton: Locator;
    checkoutPageCouponApplied: Locator;
    checkoutPageEMailTextbox: Locator;
    checkoutPageEmailLabel: Locator;
    checkoutPageCountryDropdown: Locator;
    checkoutPageCountryDropdownSectionList: Locator;
    checkoutPagePlaceOrderButton: Locator;

    constructor(page)
    {
        this.page=page;
        this.checkoutProductTitleText = page.locator(".item__title");
        this.checkoutPageCCNum = page.locator(".form__cc input").nth(0);
        this.checkoutPageCCExpMonth = page.locator(".form__cc select").nth(0);
        this.checkoutPageCCExpYear = page.locator(".form__cc select").nth(1);
        this.checkoutPageCC_CVV = page.locator(".field.small input").nth(0);
        this.checkoutPageCCName = page.locator("text=Name on Card ").locator("..").locator("input");
        this.checkoutPageApplyCouponTextbox = page.locator(".field.small input").nth(1);
        this.checkoutPageApplyCouponButton = page.locator("[type='submit']");
        this.checkoutPageCouponApplied = page.locator("text=* Coupon Applied");
        this.checkoutPageEMailTextbox = page.locator(".details__user input").nth(0);
        this.checkoutPageEmailLabel = page.locator("label[type='text']");
        this.checkoutPageCountryDropdown = page.locator("[placeholder*='Country']");
        this.checkoutPageCountryDropdownSectionList = page.locator(".ta-results");
        this.checkoutPagePlaceOrderButton = page.locator(".action__submit");
    }

    async fillCreditCardData(name: string, number: string, month: string, year: string, cvv: string) {
        await this.checkoutPageCCName.fill(name);
        await this.checkoutPageCCNum.fill(number);
        await this.checkoutPageCCExpMonth.selectOption(month);
        await this.checkoutPageCCExpYear.selectOption(year);
        await this.checkoutPageCC_CVV.fill(cvv);
    }

    async applyCouponCode(couponCode: string)
    {
        await this.checkoutPageApplyCouponTextbox.fill(couponCode);
        await this.checkoutPageApplyCouponButton.click();
    }

    async fillEmail(email: string) 
    {
        await this.checkoutPageEMailTextbox.fill(email);
    }

    async selectCountry(countryCode: string, country: string) {
        await this.checkoutPageCountryDropdown.click();
        await this.checkoutPageCountryDropdown.pressSequentially(countryCode, {delay:100});  
        await this.checkoutPageCountryDropdownSectionList.waitFor();
        const elementOptionsCount: number = await this.checkoutPageCountryDropdownSectionList.locator("button").count();
        for(let i=0; i<elementOptionsCount; i++)
        {
            const text = await this.checkoutPageCountryDropdownSectionList.locator("button").nth(i).textContent();
            if(text === country) // ALTERNATIVE: if(text.includes(CHECKOUT_PAGE_COUNTRY))
            {
                await this.checkoutPageCountryDropdownSectionList.waitFor();
                await this.checkoutPageCountryDropdownSectionList.locator("button").nth(i).click();
                break;
            }
        }
    }

    async placeOrder()
    {
        await this.checkoutPagePlaceOrderButton.click();
    }

    async validateProductNameText(productName: string)
    {
        await expect(this.checkoutProductTitleText).toContainText(productName); // Validate the Selected Product Shows up on the Checkout Page
    }

    async validateCheckoutCouponApplied(couponCode: string)
    {
        await expect(this.checkoutPageCouponApplied).toContainText(couponCode);
    }

    async validateEmail(email: string)
    {
        await expect(this.checkoutPageEmailLabel).toContainText(email);
    }

}
module.exports = {Checkout}