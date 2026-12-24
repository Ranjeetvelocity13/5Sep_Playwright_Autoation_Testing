
export class LoginPage {

    // Step 1: Constructor receives the Playwright page object
    constructor(page) {

        // Store the page object for accessing browser actions
        this.page = page;

        // =========================================
        // Step 2: Define all web element locators
        // =========================================

        // Email textbox locator
        this.emailTextBox = page.locator('[name="email"]');

        // Password textbox locator
        this.passwordTextBox = page.locator('[name="pass"]');

        // Login button locator
        this.loginButton = page.locator("//span[text()='Log in']");

        // Forgot password link locator
        this.forgotPasswordLink = page.locator("//span[text()='Forgotten password?']");
    }

    // =========================================
    // Step 3: Define page action methods
    // =========================================

    // Navigate to Facebook application
    async openFacebook() {

        await this.page.goto("https://www.facebook.com/");
    }

    // Enter email address or mobile number
    async enterEmail(email) {

        await this.emailTextBox.fill(email);
    }

    // Enter password
    async enterPassword(password) {

        await this.passwordTextBox.fill(password);
    }

    // Click on Login button
    async clickLogin() {

        await this.loginButton.click();
    }

    // Click on Forgot Password link
    async clickForgotPassword() {

        await this.forgotPasswordLink.click();
    }
}
