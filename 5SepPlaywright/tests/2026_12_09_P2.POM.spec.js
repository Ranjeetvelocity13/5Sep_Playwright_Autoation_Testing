// ==============================
// SauceDemo POM External Data Test
// ==============================

// Import Playwright assertions.
import { test, expect } from "@playwright/test";

// Import the separate page-object classes from the pages3 folder.
// Each class contains locators and actions for one area of the application.
import { SauceLoginPage } from "../pages3/SLoginPage";
import { InventoryPage } from "../pages3/InventoryPage";
import { CartPage } from "../pages3/CartPage";
import { CheckoutPage } from "../pages3/CheckoutPage";

// Import SauceDemo credentials, products, and checkout data from JSON.
import sauceDemoData from "../TestData/sauceDemoData.json";

// Find the three-apparel-product scenario by its unique scenario ID.
// Keeping the scenario ID in test code makes the JSON data easy to change.
const purchaseScenario = sauceDemoData.scenarios.find(
    ({ id }) => id === "SD-002"
);

// Stop execution with a clear error if the required scenario is missing.
if (!purchaseScenario) {
    throw new Error("Test data is missing the SauceDemo SD-002 scenario.");
}

// Register the complete SauceDemo purchase test.
test("Purchase apparel products using external JSON data", async ({ page }) => {

    // Create page-object instances for the login, inventory, cart, and checkout pages.
    const loginPage = new SauceLoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Select the credentials identified by the scenario's credentialKey.
    const credentials = sauceDemoData.credentials[purchaseScenario.credentialKey];

    // Open the SauceDemo base URL stored in the external JSON file.
    await loginPage.goto(sauceDemoData.application.baseUrl);

    // Login using credentials read from the JSON test-data file.
    await loginPage.login(credentials.username, credentials.password);

    // Verify that successful login displays the Products inventory page.
    await expect(inventoryPage.pageTitle).toHaveText("Products");

    // Add every product listed by the selected scenario to the cart.
    for (const product of purchaseScenario.products) {
        await inventoryPage.addToCart(product.id);
    }

    // Verify the badge count read from the external scenario.
    await inventoryPage.verifyCartCount(purchaseScenario.expectedCartCount);

    // Open the shopping cart page.
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);

    // Verify the number of items and item names in the cart.
    await cartPage.verifyItemCount(purchaseScenario.expectedCartCount);
    await cartPage.verifyItemNames(
        purchaseScenario.products.map(({ name }) => name)
    );

    // Start checkout.
    await cartPage.checkout();

    // Read customer details from the external JSON checkout section.
    const { firstName, lastName, postalCode } = sauceDemoData.checkout.customer;

    // Enter customer details and continue to the checkout overview page.
    await checkoutPage.enterCustomerDetails(firstName, lastName, postalCode);
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);

    // Finish the purchase.
    await checkoutPage.finish();

    // Verify the success message read from the external JSON test data.
    await checkoutPage.verifyOrderComplete(
        sauceDemoData.checkout.confirmationMessage
    );
});
