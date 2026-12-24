
import { test, expect } from "@playwright/test";

// ============================================================
// TC001 - NAVIGATION TEST VALIDATION
// ============================================================

test("TC001 - Navigation Test Validation", async ({ page }) => {

    // Step 1: Navigate to Facebook
    await page.goto("https://www.facebook.com/");

    console.log("Step 1 - Current URL:", page.url());

    const facebookTitle = await page.title();
    console.log("Facebook Title:", facebookTitle);

    // Validate Facebook page title and URL
    await expect(page).toHaveTitle(facebookTitle);
    await expect(page).toHaveURL(/facebook/);

    console.log("Facebook page opened. Title and URL verified.");

    await page.waitForTimeout(5000);

    // Step 2: Navigate to SauceDemo
    await page.goto("https://www.saucedemo.com/");

    console.log("Step 2 - Current URL:", page.url());

    const sauceDemoTitle = await page.title();
    console.log("SauceDemo Title:", sauceDemoTitle);

    // Validate SauceDemo page title
    await expect(page).toHaveTitle(sauceDemoTitle);

    await page.waitForTimeout(3000);

    // Step 3: Navigate back to Facebook
    await page.goBack();

    console.log("Navigated back to Facebook.");

    await expect(page).toHaveTitle(facebookTitle);

    await page.waitForTimeout(3000);

    // Step 4: Navigate forward to SauceDemo
    await page.goForward();

    console.log("Navigated forward to SauceDemo.");

    await expect(page).toHaveTitle(sauceDemoTitle);

    await page.waitForTimeout(3000);

    // Step 5: Reload the current page
    await page.reload();

    console.log("Reloaded the current page.");

    await expect(page).toHaveTitle(sauceDemoTitle);

    console.log("Navigation flow completed successfully.");
});


// ============================================================
// TC002 - DASHBOARD PAGE
// ============================================================

test("TC002 - Dashboard Page", async ({ page }) => {

    // Navigate to the Register page
    await page.goto("https://demo.automationtesting.in/Register.html");

    // Get the page title
    const pageTitle = await page.title();
    console.log("Page Title:", pageTitle);

    // Validate the page title
    await expect(page).toHaveTitle(pageTitle);

    // Static wait for 10 seconds (demonstration only)
    await page.waitForTimeout(10000);

    // Validate the current URL
    await expect(page).toHaveURL(
        "https://demo.automationtesting.in/Register.html"
    );

    console.log("Dashboard page URL and title verified.");
});


// ============================================================
// TC003 - DASHBOARD PAGE 1
// ============================================================

test("TC003 - Dashboard Page 1", async ({ page }) => {

    // Navigate to the Register page
    await page.goto("https://demo.automationtesting.in/Register.html");

    // Get the page title
    const pageTitle = await page.title();
    console.log("Page Title:", pageTitle);

    // Validate the page title
    await expect(page).toHaveTitle(pageTitle);

    // Static wait for 10 seconds (demonstration only)
    await page.waitForTimeout(10000);

    // Validate the current URL
    await expect(page).toHaveURL(
        "https://demo.automationtesting.in/Register.html"
    );

    console.log("Dashboard page 1 URL and title verified.");
});


/*
============================================================
METHOD USAGE THEORY
============================================================

1. page.goto(url)
   Purpose:
   Navigates to a specified URL.

   Example:
   await page.goto("https://www.facebook.com/");


2. page.url()
   Purpose:
   Returns the current page URL as a string.

   Example:
   const currentURL = page.url();


3. page.title()
   Purpose:
   Returns the current page title as a string.

   Example:
   const pageTitle = await page.title();


4. expect(page).toHaveTitle(expectedTitle)
   Purpose:
   Verifies the page title.
   Automatically retries until the assertion passes
   or the assertion timeout is reached.

   Example:
   await expect(page).toHaveTitle("Facebook");


5. expect(page).toHaveURL(expectedURL)
   Purpose:
   Verifies the current page URL.

   Example:
   await expect(page).toHaveURL("https://www.facebook.com/");


6. expect(page).toHaveURL(/facebook/)
   Purpose:
   Checks whether the current URL matches the regular expression.
   Here, the URL must contain "facebook" in a matching position.

   Example:
   await expect(page).toHaveURL(/facebook/);


7. page.goBack()
   Purpose:
   Navigates to the previous page in browser history.

   Example:
   await page.goBack();


8. page.goForward()
   Purpose:
   Navigates to the next page in browser history.

   Example:
   await page.goForward();


9. page.reload()
   Purpose:
   Reloads the current page.

   Example:
   await page.reload();


10. page.waitForTimeout(milliseconds)
    Purpose:
    Pauses the test for a specified duration.

    Example:
    await page.waitForTimeout(5000);

    5000 milliseconds = 5 seconds.

    Note:
    Prefer auto-waiting and web-first assertions over
    unnecessary static waits.


============================================================
IMPORTANT CONCEPTS
============================================================

1. page.goto(), page.title(), page.goBack(),
   page.goForward(), page.reload(), and page.waitForTimeout()
   return Promises.

2. page.url() returns the current URL synchronously,
   so await is not required.

3. async is used to declare an asynchronous function.

4. await waits for an awaited Promise's result before
   continuing inside the current async function.

5. Each test gets its own isolated browser context and page
   through Playwright's fixtures.

6. A test title should describe the scenario being tested.

============================================================
*/
