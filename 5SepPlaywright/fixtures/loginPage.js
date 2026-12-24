import { test as base, expect } from "@playwright/test";
import { TestLogin } from "../pages/TestLogin.js";

const test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new TestLogin(page);
        await loginPage.navigate();
        await loginPage.login("Admin", "admin123");
        await use(loginPage);
    }
});

export { test, expect };