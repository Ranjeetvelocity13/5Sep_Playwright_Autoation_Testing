import { test, expect } from "@playwright/test";

test("Handle Checkboxes and Radio Buttons", async ({ page }) => {

    // Open the application
    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Handle Checkboxes

    // Locate Sunday and Monday checkboxes
    const sundayCheckbox = page.locator("#sunday");
    const mondayCheckbox = page.locator("#monday");

    // Select Sunday checkbox
    await sundayCheckbox.check();

    // Verify Sunday checkbox is selected
    await expect(sundayCheckbox).toBeChecked();

    // Select Monday checkbox
    await mondayCheckbox.check();

    // Verify Monday checkbox is selected
    await expect(mondayCheckbox).toBeChecked();

    // Unselect Sunday checkbox
    await sundayCheckbox.uncheck();

    // Verify Sunday checkbox is unselected
    await expect(sundayCheckbox).not.toBeChecked();


    // 2. Handle Radio Buttons

    // Locate Male radio button
    const maleRadio = page.locator("#male");

    // Verify radio button is enabled
    await expect(maleRadio).toBeEnabled();

    // Verify radio button is not selected initially
    await expect(maleRadio).not.toBeChecked();

    // Select Male radio button
    await maleRadio.check();

    // Verify Male radio button is selected
    await expect(maleRadio).toBeChecked();

});