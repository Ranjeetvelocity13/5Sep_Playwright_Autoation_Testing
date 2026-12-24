import { test, expect } from "../fixtures/pages.fixture.js";

test("Complete a purchase using fixture page objects", async ({
    page,
    loginInventory,
    cartPage,
    checkoutPage,
}) => {
    await expect(loginInventory.pageTitle).toHaveText("Products");

    await loginInventory.addToCart("sauce-labs-backpack");
    await loginInventory.verifyCartCount(1);

    await loginInventory.openCart();
    await expect(page).toHaveURL(/cart/);
    await cartPage.verifyItemCount(1);
    await cartPage.verifyItemNames(["Sauce Labs Backpack"]);

    await cartPage.checkout();
    await checkoutPage.enterCustomerDetails("John", "Doe", "333222");
    await expect(page).toHaveURL(/checkout/);

    await checkoutPage.finish();
    await checkoutPage.verifyOrderComplete("Thank you for your order!");
});