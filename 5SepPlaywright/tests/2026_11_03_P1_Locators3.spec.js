import { test, expect } from "@playwright/test";

// ======================================================
// Example: Playwright Built-in Locators
// ======================================================

test("OrangeHRM - Forgot Password @Smoke", async ({ page }) => {

    // Navigate to OrangeHRM login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Enter Username
    await page.getByRole("textbox", { name: "Username" }).fill("Admin");

    // Enter Password
    await page.getByRole("textbox", { name: "Password" }).fill("admin123");

    // Click Forgot Password link
    await page.getByText("Forgot your password?").click();

    // Verify Reset Password page
    await expect(page.getByRole("heading", { name: "Reset Password" })
    ).toBeVisible();

});