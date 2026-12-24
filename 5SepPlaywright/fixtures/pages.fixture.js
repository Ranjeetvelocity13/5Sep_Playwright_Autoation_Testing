import { test as base, expect } from "@playwright/test";

import { SauceLoginPage } from "../pages3/SLoginPage";
import { InventoryPage } from "../pages3/InventoryPage";
import { CartPage } from "../pages3/CartPage";
import { CheckoutPage } from "../pages3/CheckoutPage";

const test = base.extend({

    loginPage: async ({ page }, use) => {

        await use(new SauceLoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {

        await use(new InventoryPage(page));
    },
    cartPage: async ({ page, }, use) => {

        await use(new CartPage(page));
    },
    checkoutPage: async ({ page }, use) => {

        await use(new CheckoutPage(page));
    },
    loginInventory: async ({ page, loginPage, inventoryPage }, use) => {

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        await use(inventoryPage);
    }
});

export { test, expect };