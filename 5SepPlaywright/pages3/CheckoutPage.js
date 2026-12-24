import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

export class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueButton = page.locator("#continue");
        this.finishButton = page.locator("#finish");
        this.confirmationMessage = page.locator(".complete-header");
    }

    async enterCustomerDetails(firstName, lastName, postalCode) {
        await this.enterText(this.firstName, firstName);
        await this.enterText(this.lastName, lastName);
        await this.enterText(this.postalCode, postalCode);
        await this.clickButton(this.continueButton);
    }

    async finish() {
        await this.clickButton(this.finishButton);
    }

    async verifyOrderComplete(expectedMessage) {
        await expect(this.confirmationMessage).toHaveText(expectedMessage);
    }
}