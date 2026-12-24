
import { test, expect } from "@playwright/test";
// test: Used to define test cases and hooks.
// expect: Used for assertions and validations.


// --------------------------------------------------
// 1. BEFORE EACH HOOK
// --------------------------------------------------

/*
test.beforeEach():

Executes before every test case.

In this example:
1. Navigate to the login page.
2. Wait for the page to load.
3. Enter the username.
4. Enter the password.

If there are 2 test cases, beforeEach() executes 2 times.
*/

test.beforeEach(async ({ page }) => {

    console.log("----------------------------");
    console.log("Before Each Hook Started");

    // Step 1: Navigate to the login page.
    await page.goto("https://the-internet.herokuapp.com/login");

    // Step 2: Wait until the DOMContentLoaded event occurs.
    // This means the initial HTML document has been completely loaded and parsed.
    await page.waitForLoadState("domcontentloaded");

    // Step 3: Enter the username.
    // fill(): Clears the existing value and enters the specified text.
    await page.locator("#username").fill("tomsmith");

    // Step 4: Enter the password.
    await page.locator("#password").fill("SuperSecretPassword!");

    console.log("Navigate to Login Page");
    console.log("Username and Password Entered");
});


// --------------------------------------------------
// 2. AFTER EACH HOOK
// --------------------------------------------------

/*
test.afterEach():

Executes after every test case.

In this example:
1. Prints the afterEach message.
2. Displays test execution completion.

Useful for cleanup operations and logging test execution.
*/

test.afterEach(async ({ page }) => {

    console.log("After Each Hook");
    console.log("Test Execution Completed");
});


// --------------------------------------------------
// 3. TEST CASE 1 - VALID LOGIN
// --------------------------------------------------

/*
Test Scenario:
1. beforeEach() navigates to the login page.
2. Username and password are entered.
3. Click the Login button.
4. Verify successful login using the URL.
*/

test("TC01 - Valid Login", async ({ page }) => {

    // Click the Login button.
    await page.locator('//button[@type="submit"]').click();

    // toHaveURL(): Validates the current page URL.
    // /secure/: Checks whether the URL contains the word "secure".
    await expect(page).toHaveURL(/secure/);

    console.log("Valid Login Test Passed");
});


// --------------------------------------------------
// 4. TEST CASE 2 - INVALID LOGIN
// --------------------------------------------------

/*
Test Scenario:
1. beforeEach() again navigates to the login page.
2. Valid credentials are entered.
3. Click the Login button.
4. Validate the expected error message.

IMPORTANT:
This test currently enters valid credentials, so the expected
invalid-password message will not appear.
*/

test("TC02 - Invalid Login", async ({ page }) => {

    // Override the password entered by beforeEach().
    await page.locator("#password").fill("InvalidPassword123");

    // Click the Login button.
    await page.locator('//button[@type="submit"]').click();

    // Locate the error message.
    const errorMsg = page.locator("#flash");

    // toContainText(): Checks whether the element contains expected text.
    // Playwright automatically waits for the assertion.
    await expect(errorMsg).toContainText("Your password is invalid!");

    console.log("Invalid Login Test Passed");
});
