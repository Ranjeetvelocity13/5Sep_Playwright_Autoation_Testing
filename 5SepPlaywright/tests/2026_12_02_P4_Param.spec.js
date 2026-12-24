
import { test, expect } from "@playwright/test";
import loginData from "../TestData/loginData.json";

// Data-Driven Login Testing using JSON

for (const data of loginData) {

    // Creates a separate test case for each JSON object
    test(`Login Test - ${data.username}`, async ({ page }) => {

        // Navigate to OrangeHRM login page
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

        // Enter username and password from JSON data
        await page.getByPlaceholder("username").fill(data.username);
        await page.getByPlaceholder("Password").fill(data.password);

        // Click on Login button
        await page.getByRole("button", { name: "Login" }).click();

        // Validate the expected result from JSON data
        if (data.expected === "Dashboard") {

            // Verify that the Dashboard heading is visible
            await expect(page.locator("h6")).toHaveText("Dashboard");

            console.log(`Login successful: ${data.username}`);
        }
        else {

            // Verify the invalid credentials error message
            await expect(page.getByText("Invalid credentials")).toBeVisible();

            console.log(`Login failed as expected: ${data.username}`);
        }
    });
}
