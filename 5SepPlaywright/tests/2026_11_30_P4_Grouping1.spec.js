
import { test, expect } from "@playwright/test";
// test: Used to define test cases and group related test cases.
// expect: Used for assertions and validations.
// Note: expect is imported but not used in this example.

// Grouping means organizing multiple related test cases into a single block.
// test.describe(): Used to create a logical group of related test cases.
// Benefits:
// 1. Organizes test cases based on functionality.
// 2. Improves readability and maintainability.
// 3. Allows us to apply hooks to a specific group.
// 4. Makes test execution and reporting easier.

// Group 1: Login Tests
test.describe("Login Tests", () => {

    test("Valid login", async ({ page }) => {
        // Test case 1: Valid login scenario.
        // page: Built-in Playwright fixture representing a browser tab.
        console.log("Valid Test");
    });

    test("Invalid login", async ({ page }) => {
        // Test case 2: Invalid login scenario.
        console.log("Invalid Test");
    });

    test("Empty login credentials", async ({ page }) => {
        // Test case 3: Empty username and password scenario.
        console.log("Empty Test");
    });
});

// Group 2: Admin Tests
test.describe("Admin Tests", () => {

    test("Admin Valid login", async ({ page }) => {
        // Test case 1: Admin login with valid credentials.
        console.log("Admin Valid Test");
    });

    test("Admin Invalid login", async ({ page }) => {
        // Test case 2: Admin login with invalid credentials.
        console.log("Admin Invalid Test");
    });
});
