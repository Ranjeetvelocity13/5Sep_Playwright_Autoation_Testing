
import { test, expect } from "@playwright/test";
// test: Used to define test cases and group related test cases.
// expect: Used to perform assertions and validations.

// --------------------------------------------------
// 1. TEST GROUPING USING test.describe()
// --------------------------------------------------

/*
test.describe():

1. Used to group related test cases.
2. Improves test organization and readability.
3. Multiple test cases can be written inside one group.
4. Each test case executes independently.

IMPORTANT:
Do not use async with the test.describe() callback.
*/

test.describe("Login Functionality", () => {

    // Test Case 1: Verify Login Page URL
    test("Verify Login page URL", async ({ page }) => {

        // Navigate to Facebook login page.
        await page.goto("https://www.facebook.com/");

        // toHaveURL(): Validates the current page URL.
        // /facebook/: Regular expression that checks whether
        // the URL contains the word "facebook".
        await expect(page).toHaveURL(/facebook/);
    });

    // Test Case 2: Verify Login Page Title
    test("Verify Login page title", async ({ page }) => {

        await page.goto("https://www.facebook.com/");

        // toHaveTitle(): Validates the browser page title.
        // This assertion automatically waits until the expected title appears.
        await expect(page).toHaveTitle("Facebook");

        // XPath example:
        // //span[contains(text(),'Explore the things ')]
    });

    // Test Case 3: Verify Page Text Visibility
    test("Verify page text", async ({ page }) => {

        await page.goto("https://www.facebook.com/");

        // locator(): Creates a Locator object for the matching element.
        // No await is required because locator() itself is not asynchronous.
        const text = page.locator("//span[contains(text(),'Explore the things ')]");

        // toBeVisible(): Checks whether the element is visible on the page.
        // Automatically retries until the assertion passes or times out.
        await expect(text).toBeVisible();
    });
});

// --------------------------------------------------
// 2. INDEPENDENT TEST OUTSIDE THE GROUP
// --------------------------------------------------

/*
This test is outside the Login Functionality group.

It is an independent test case.
*/

test("Demo Test", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    console.log("Demo Test Executed");
});

// --------------------------------------------------
// 3. NESTED TEST GROUPING
// --------------------------------------------------

/*
Nested Grouping:

Creating one test.describe() block inside another test.describe() block.

Application Testing
    |
    |--- Login Module
    |       |--- Valid Login
    |       |--- Invalid Login
    |
    |--- Product Module
            |--- Verify Product Search
            |--- Verify Product Filter

test.describe.only():

Executes only the selected describe group.
All tests outside this selected group are skipped.

IMPORTANT:
Remove .only before committing or sharing the test suite.
*/

test.describe.only("Application Testing", () => {

    // Nested Group 1: Login Module
    test.describe("Login Module", () => {

        test("Valid Login", async ({ page }) => {

            console.log("Valid Login");
        });

        test("Invalid Login", async ({ page }) => {

            console.log("Invalid Login");
        });
    });

    // Nested Group 2: Product Module
    test.describe("Product Module", () => {

        test("Verify Product Search", async ({ page }) => {

            console.log("Product Search");
        });

        test("Verify Product Filter", async ({ page }) => {

            console.log("Product Filter");
        });
    });
});
