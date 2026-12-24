import { BasePage } from "./BasePage";

export class SauceLoginPage extends BasePage {

    // Constructor
    constructor(page) {

        // Call parent class constructor
        super(page);

        // Login Page Locators
        this.usernameInput = page.locator("#user-name");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("#login-button");

        // Product Page Locators
        this.pageTitle = page.locator(".title");
        this.menuButton = page.locator("#react-burger-menu-btn");
        this.logoutLink = page.locator("#logout_sidebar_link");
    }

    // Navigate to SauceDemo application
    async goto(url = "https://www.saucedemo.com/") {

        await this.navigate(url);
    }

    // Login method
    async login(username, password) {

        await this.enterText(this.usernameInput, username);
        await this.enterText(this.passwordInput, password);
        await this.clickButton(this.loginButton);
    }

    // Logout method
    async logout() {

        await this.clickButton(this.menuButton);
        await this.clickButton(this.logoutLink);
    }
}
