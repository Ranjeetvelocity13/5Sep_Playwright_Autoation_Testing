
export class BasePage {

    // Step 1: Constructor receives the Playwright page object
    constructor(page) {

        // Store the page object
        this.page = page;
    }

    // =========================================
    // Step 2: Common reusable methods
    // =========================================

    // Navigate to the given URL
    async navigate(url) {

        await this.page.goto(url);
    }

    // Click on any web element
    async clickButton(locator) {

        await locator.click();
    }

    // Enter text into any textbox
    async enterText(locator, text) {

        await locator.fill(text);
    }

    // Get text from any web element
    async getText(locator) {

        return await locator.textContent();
    }
}
