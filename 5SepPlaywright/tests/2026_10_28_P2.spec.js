
import { test, expect } from "@playwright/test";

// ============================================================
// NAVIGATION - PAGE TITLE AND URL VALIDATION
// ============================================================

test("Dashboard Page", async ({ page }) => {

    // 1. Navigate to the Register page
    await page.goto("https://demo.automationtesting.in/Register.html");

    // 2. Get the current page title
    let pageTitle = await page.title();
    console.log("Page Title:", pageTitle);

    // 3. Verify the page title
    await expect(page).toHaveTitle(pageTitle);

    // 4. Get the current page URL
    let pageURL = await page.url();
    console.log("Page URL:", pageURL);

    // 5. Static wait for 10 seconds (for demonstration only)
    await page.waitForTimeout(10000);

    // 6. Verify the current page URL
    await expect(page).toHaveURL(
        "https://demo.automationtesting.in/Register.html"
    );
});

/*
============================================================
METHOD USAGE THEORY
============================================================

1. page.goto(url)
   Purpose:
   Navigates to the specified URL.

   Example:
   await page.goto("https://example.com");

2. page.title()
   Purpose:
   Returns the current page title as a string.

   Example:
   let pageTitle = await page.title();

3. page.url()
   Purpose:
   Returns the current page URL as a string.

   Example:
   let pageURL = await page.url();

4. expect(page).toHaveTitle(expectedTitle)
   Purpose:
   Verifies that the page title matches the expected title.
   Automatically retries until the assertion passes or
   the assertion timeout is reached.

   Example:
   await expect(page).toHaveTitle("Register");

5. expect(page).toHaveURL(expectedURL)
   Purpose:
   Verifies that the current page URL matches the expected URL.
   Automatically retries until the assertion passes or
   the assertion timeout is reached.

   Example:
   await expect(page).toHaveURL(
       "https://demo.automationtesting.in/Register.html"
   );

6. page.waitForTimeout(milliseconds)
   Purpose:
   Pauses the test for the specified duration.

   Example:
   await page.waitForTimeout(5000);

   Explanation:
   5000 milliseconds = 5 seconds.
   10000 milliseconds = 10 seconds.

   Note:
   This is a static wait. Prefer Playwright's auto-waiting
   and web-first assertions when possible.

============================================================
IMPORTANT CONCEPTS
============================================================

1. page.goto(), page.title(), and page.url() return Promises.
   Therefore, we use await to obtain their results.

2. toHaveTitle() and toHaveURL() are Playwright assertions
   that automatically retry until they pass or time out.

3. The page fixture represents a browser tab and is provided
   automatically by Playwright.

4. await pauses the current async function until the awaited
   operation's Promise settles. It does not block the entire
   JavaScript program.

============================================================
*/
