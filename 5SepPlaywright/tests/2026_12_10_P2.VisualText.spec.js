import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const baseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
test("Visual Testing", async ({ page }) => {


    await page.goto(baseUrl);

    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    await expect(page).toHaveScreenshot('orangehrm-desktop-login.png', {
        fullPage: true, // Capture the entire page, including content below the viewport.
        animations: 'disabled', // Disable animations so screenshots are consistent.
        caret: 'hide', // Hide the text cursor to avoid blink-related differences.
        threshold: 0.1, // Allow small per-pixel color differences.
        maxDiffPixels: 5000 // Allow up to 5,000 pixels to differ from the baseline.
    });
});


test("Visual Testing invalid msg", async ({ page }) => {


    await page.goto(baseUrl);

    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin1234');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await expect(page).toHaveScreenshot('orangehrm-invalid-login.png', {

        fullPage: true, // Capture the entire page, including content below the viewport.
        animations: 'disabled', // Disable animations so screenshots are consistent.
        caret: 'hide', // Hide the text cursor to avoid blink-related differences.
        threshold: 0.1, // Allow small per-pixel color differences.
        maxDiffPixels: 5000 // Allow up to 5,000 pixels to differ from the baseline.

    });
});

//accessibility testing checks weather the page is accessible or not with the help of axe-core library.
//shadow dom elements are not accessible by default, so we need to enable it in the axe-core configuration.
//playwright has a built-in support for shadow dom elements, so we can use it to test the accessibility of shadow dom elements.