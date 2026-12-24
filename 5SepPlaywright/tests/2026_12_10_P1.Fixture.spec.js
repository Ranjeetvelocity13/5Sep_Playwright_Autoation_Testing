import { test, expect } from "../fixtures/loginPage.js";

test("Verify successful login", async ({ loginPage, page }) => {

    await expect(page).toHaveURL(/dashboard/);

});

