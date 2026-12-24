// ============================================================
// XPATH BY TEXT
// ============================================================

/*
Definition:
XPath by Text is used to locate an HTML element using its text content.

Syntax:
    //tagName[text()="Text Value"]

Examples:
    //h1[text()="Automation Demo Site"]
    //span[text()="Log in"]
    //a[text()="Forgotten password?"]

Explanation:
    //       - Searches for matching elements in the document.
    h1       - HTML tag name.
    text()   - Selects the text content of an element.
    =        - Checks for an exact text match.
    "..."    - Expected text value.

Note:
The text value must match the actual DOM text.
Whitespace and nested elements can affect exact text matching.
*/

// ============================================================
// TEST CASE 1 - XPATH BY TEXT - AUTOMATION DEMO
// ============================================================

import { test, expect } from "@playwright/test";

test("XPath by Text - Automation Demo", async ({ page }) => {

   // Navigate to the Registration page
   await page.goto("https://demo.automationtesting.in/Register.html");

   // Locate the heading using XPath by text
   const heading = page.locator('//h1[text()="Automation Demo Site "]');

   // Print the locator object
   console.log(heading);

   // Verify that the heading is visible
   await expect(heading).toBeVisible();

});

// ============================================================
// TEST CASE 2 - XPATH BY TEXT - FACEBOOK
// ============================================================

test.only("XPath by Text - Facebook", async ({ page }) => {

   // Navigate to Facebook
   await page.goto("https://www.facebook.com/");

   // Enter the email address
   await page.locator('//input[@name="email"]').fill("Amit@gmail.com");

   // Enter the password
   await page.locator('//input[@name="pass"]').fill("Amit@gmail.com");

   // Click the Log in button using XPath by text
   await page.locator('//span[text()="Log in"]').click();

   // Other XPath examples:
   // Forgotten password:
   // //a[text()="Forgotten password?"]

   // Create new account:
   // //a[text()="Create new account"]

});

/*
============================================================
METHOD USAGE THEORY
============================================================

1. page.goto(url)
   Purpose:
   Navigates to the specified URL.

   Example:
   await page.goto("https://www.facebook.com/");


2. page.locator(xpath)
   Purpose:
   Creates a locator for matching elements.

   Example:
   const heading = page.locator('//h1[text()="Welcome"]');


3. locator.fill(value)
   Purpose:
   Enters text into an input field or textarea.

   Example:
   await page.locator('//input[@name="email"]').fill("test@gmail.com");


4. locator.click()
   Purpose:
   Clicks the located element.

   Example:
   await page.locator('//span[text()="Log in"]').click();


5. expect(locator).toBeVisible()
   Purpose:
   Verifies that an element is visible.
   Playwright automatically retries the assertion until it passes
   or the assertion timeout is reached.

   Example:
   await expect(heading).toBeVisible();


6. console.log(locator)
   Purpose:
   Prints the locator object for debugging.
   It does not print the element's text.

   To print the actual text:
   const headingText = await heading.textContent();
   console.log(headingText);


============================================================
TEST EXECUTION AND WORKERS
============================================================

1. Run all tests:
   npx playwright test

2. Run tests in headed mode:
   npx playwright test --headed

3. Run a specific file:
   npx playwright test filename.spec.js

4. Run only tests marked with test.only:
   npx playwright test

   Note:
   test.only runs only the focused test or tests in the selected
   test files. Remove test.only before sharing or committing code.

5. Run tests using five workers:
   npx playwright test --workers=5

============================================================
EXECUTION TIME EXAMPLE
============================================================

Suppose there are 10 test cases and each takes 10 minutes.

Sequential execution with one worker:
    10 tests × 10 minutes = approximately 100 minutes.

With five workers:
    The tests may run in parallel, reducing total time.

Actual execution time depends on test duration, setup, resources,
dependencies, and Playwright configuration.

Note:
Tests that depend on one another should not be assumed to run
in parallel safely.

============================================================
*/