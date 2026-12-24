
import { test, expect } from "@playwright/test";

// ============================================================
// TC01 - Home Page Test
// ============================================================

test("Home Page Test", async ({ page }) => {

    // Navigate to the OrangeHRM login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Get the current page title
    let pageTitle = await page.title();

    // Print the page title
    console.log("Page Title:", pageTitle);

    // Verify the actual page title
    await expect(page).toHaveTitle(pageTitle);

    // Static wait for 5 seconds
    await page.waitForTimeout(5000);

});

// ============================================================
// TC02 - Facebook Login Page
// ============================================================

test("Face Login", async ({ page }) => {

    // Navigate to Facebook
    await page.goto("https://www.facebook.com/");

});

// ============================================================
// TC03 - Facebook with Custom Browser Viewport
// ============================================================

test("Face Login 1", async ({ page }) => {

    // Set the browser viewport size
    await page.setViewportSize({
        width: 400,
        height: 300
    });

    // Navigate to Facebook
    await page.goto("https://www.facebook.com/");

});
