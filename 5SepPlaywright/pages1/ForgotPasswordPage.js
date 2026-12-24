
export class ForgotPasswordPage {

    // Step 1: Constructor receives the Playwright page object
    constructor(page) {

        // Store the page object
        this.page = page;

        // =========================================
        // Step 2: Define web element locators
        // =========================================

        // Search textbox locator
        this.searchTextBox = page.locator('[type="text"]');

        // Continue button locator using getByRole
        this.continueButton = page.getByRole("button", {
            name: "Continue"
        });
    }

    // =========================================
    // Step 3: Define page action methods
    // =========================================

    // Enter registered email address or mobile number
    async enterEmail(email) {

        await this.searchTextBox.fill(email);
    }

    // Click on Continue button
    async clickContinue() {

        await this.continueButton.click();
    }
}
