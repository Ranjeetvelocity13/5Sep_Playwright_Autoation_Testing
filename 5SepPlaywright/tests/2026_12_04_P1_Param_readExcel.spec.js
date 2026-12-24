
import { test, expect } from "@playwright/test";
import * as XLSX from "xlsx";

// Read Excel workbook
const workbook = XLSX.readFile(
    "/Users/ranjeetkendre/Desktop/5_Sep_2026_Playwright_Batch/5SepPlaywright/TestData/SauceLogin1.xlsx"
);

// Access the LoginData worksheet
const worksheet = workbook.Sheets["LoginData"];

// Convert Excel worksheet data into JSON objects
const testData = XLSX.utils.sheet_to_json(worksheet);

// Data-Driven Login Testing using Excel

// Create a separate Playwright test for each Excel row
for (const data of testData) {

    test(`Login Test - ${data.TestCaseID}`, async ({ page }) => {

        // Navigate to SauceDemo application
        await page.goto("https://www.saucedemo.com/");

        // Enter username and password from Excel
        await page.locator("#user-name").fill(data.Username);
        await page.locator("#password").fill(data.Password);

        // Click on Login button
        await page.locator("#login-button").click();

        // Validate the expected result
        if (data.Expected === "success") {

            // Verify successful login
            await expect(page).toHaveURL(/inventory/);

            console.log(`Login successful: ${data.TestCaseID}`);
        }
        else {

            // Verify invalid login error message
            await expect(page.locator('[data-test="error"]')).toBeVisible();

            console.log(`Login failed as expected: ${data.TestCaseID}`);
        }
    });
}
