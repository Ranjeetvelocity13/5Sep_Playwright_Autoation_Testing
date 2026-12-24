import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../pages3/SLoginPage";
import { InventoryPage } from "../pages3/InventoryPage";
import { CartPage } from "../pages3/CartPage";
import { CheckoutPage } from "../pages3/CheckoutPage";

test.describe("SauceDemo Purchase Flow", () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to the SauceDemo login page before each test
        const loginPage = new SauceLoginPage(page);
        await loginPage.goto(ion

        );
    });

    test("SauceDemo completes a three-product purchase", async ({ page }) => {

        const loginPage = new SauceLoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        await loginPage.login("standard_user", "secret_sauce");
        await expect(inventoryPage.pageTitle).toHaveText("Products");

        await inventoryPage.addToCart("sauce-labs-bolt-t-shirt");
        await inventoryPage.addToCart("sauce-labs-fleece-jacket");
        await inventoryPage.addToCart("sauce-labs-onesie");
        await inventoryPage.verifyCartCount(3);

        await inventoryPage.openCart();
        await expect(page).toHaveURL(/\/cart\.html$/);
        await cartPage.verifyItemCount(3);
        await cartPage.verifyItemNames([
            "Sauce Labs Bolt T-Shirt",
            "Sauce Labs Fleece Jacket",
            "Sauce Labs Onesie",
        ]);

        await cartPage.checkout();
        await checkoutPage.enterCustomerDetails("John", "Doe", "333222");
        await expect(page).toHaveURL(/\/checkout-step-two\.html$/);

        await checkoutPage.finish();
        await checkoutPage.verifyOrderComplete("Thank you for your order!");
    });
    test.afterEach(async ({ page }) => {
        console.log("SauceDemo Purchase Flow Test Completed");
    });
}); 