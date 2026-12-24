import { test, expect } from "@playwright/test";
import sauceDemoData from "../TestData/sauceDemoData.json";

for (const scenario of sauceDemoData.scenarios) {
    test(`${scenario.id} - ${scenario.name}`, async ({ page }) => {
        const credentials = sauceDemoData.credentials[scenario.credentialKey];

        await page.goto(sauceDemoData.application.baseUrl);
        await page.locator("#user-name").fill(credentials.username);
        await page.locator("#password").fill(credentials.password);
        await page.locator("#login-button").click();

        await expect(page).toHaveURL(/inventory/);

        for (const product of scenario.products) {
            await page.locator(`[data-test="add-to-cart-${product.id}"]`).click();
        }

        await expect(page.locator(".shopping_cart_badge")).toHaveText(
            String(scenario.expectedCartCount)
        );

        await page.locator('[data-test="shopping-cart-link"]').click();

        const cartItems = page.locator('[data-test="inventory-item-name"]');
        await expect(cartItems).toHaveCount(scenario.expectedCartCount);

        for (const product of scenario.products) {
            await expect(page.getByText(product.name, { exact: true })).toBeVisible();
        }
    });
}
