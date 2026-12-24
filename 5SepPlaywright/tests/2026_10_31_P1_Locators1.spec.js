// ============================================================
// ABSOLUTE XPATH VS RELATIVE XPATH
// ============================================================

/*
WHAT IS XPATH?

XPath stands for XML Path Language.
It is used to locate elements in an HTML or XML document.

There are two commonly used types:

1. Absolute XPath
2. Relative XPath


// ============================================================
// DIFFERENCE BETWEEN ABSOLUTE AND RELATIVE XPATH
// ============================================================

/*
------------------------------------------------------------
ABSOLUTE XPATH                 RELATIVE XPATH
------------------------------------------------------------

1. Starting Point:

   Starts from the document root.
                                 Starts from anywhere in the
                                 document.

2. Syntax:

   Starts with a single slash (/).
                                 Starts with a double slash (//).

3. Length:

   Usually long.
                                 Usually short.

4. Maintenance:

   Difficult to maintain.
                                 Generally easier to maintain.

5. DOM Changes:

   More likely to break when the
   DOM hierarchy changes.
                                 Less dependent on the complete
                                 DOM hierarchy.

6. Recommendation:

   Generally not recommended.
                                 Generally preferred in
                                 automation testing.

------------------------------------------------------------
EXAMPLES
------------------------------------------------------------

ABSOLUTE XPATH:

/html/body/div/form/input

RELATIVE XPATH:

//input[@name='email']

IMPORTANT:
Relative XPath is not guaranteed to remain stable.
If the target element's attributes, text, or relevant
structure change, the locator can also break.
*/


// ============================================================
// EXAMPLE 1 - ABSOLUTE XPATH
// ORANGEHRM LOGIN PAGE
// ============================================================

import { test, expect } from "@playwright/test";

test("TC-001 - Verify login using Absolute XPath", async ({ page }) => {

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    /*
    ABSOLUTE XPATH:

    Username:
    /html/body/div/div/div/div/div/div/div/form/div[1]/div/div/input

    Password:
    /html/body/div/div/div/div/div/div/div/form/div[2]/div/div/input

    EXPLANATION:

    /html  -> Starts from the root HTML element.
    /body  -> Moves to the body element.
    /div   -> Moves through the specified child elements.
    /form  -> Identifies the form element.
    /input -> Identifies the input element.

    NOTE:
    The exact DOM path can change when the application UI changes.
    */

    // Locate username using Absolute XPath
    const username = page.locator(
        "xpath=/html/body/div/div/div/div/div/div/div/form/div[1]/div/div/input"
    );

    // Locate password using Absolute XPath
    const password = page.locator(
        "xpath=/html/body/div/div/div/div/div/div/div/form/div[2]/div/div/input"
    );

    // Verify username and password fields are visible
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // Enter login credentials
    await username.fill("Admin");
    await password.fill("admin123");

    console.log("Username and password entered successfully");

    await page.waitForTimeout(4000);
});


// ============================================================
// EXAMPLE 2 - RELATIVE XPATH
// FIND ALL LINKS ON FACEBOOK
// ============================================================

test("TC-002 - Find all links using Relative XPath", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    /*
    RELATIVE XPATH:

    //a[@href]

    EXPLANATION:

    //      -> Search anywhere in the DOM.
    a       -> Select anchor (link) elements.
    @href   -> Select elements having an href attribute.

    This locator finds all anchor elements with an href attribute.
    */

    const links = page.locator("//a[@href]");

    // Count the matching links
    const linkCount = await links.count();

    console.log("Total links found:", linkCount);

    // Iterate through all matching links
    for (let i = 0; i < linkCount; i++) {

        // Get the current link using nth()
        const link = links.nth(i);

        // Get href attribute value
        const href = await link.getAttribute("href");

        // Get visible/text content of the link
        const text = await link.textContent();

        console.log(`${i + 1}. URL: ${href}`);

        console.log(`Text: ${text?.trim()}`);

        console.log("--".repeat(20));
    }
});


// ============================================================
// IMPORTANT PLAYWRIGHT METHODS USED
// ============================================================

/*
1. page.locator()

   Used to locate one or multiple elements.

   Example:
   const links = page.locator("//a[@href]");


2. count()

   Returns the total number of elements matching a locator.

   Example:
   const count = await links.count();


3. nth(index)

   Returns the element at the specified zero-based index.

   Example:
   links.nth(0) -> First element
   links.nth(1) -> Second element
   links.nth(2) -> Third element

   IMPORTANT:
   XPath indexing starts from 1.
   Playwright nth() indexing starts from 0.


4. getAttribute()

   Retrieves the value of an HTML attribute.

   Example:
   await link.getAttribute("href");


5. textContent()

   Retrieves the text content of an element.

   Example:
   await link.textContent();


6. fill()

   Enters text into an input field.

   Example:
   await username.fill("Admin");


7. toBeVisible()

   Verifies that an element is visible.


8. expect()

   Used to perform assertions in Playwright.


9. await

   Waits for an asynchronous operation to complete
   before continuing the current async function.
*/


// ============================================================
// IMPORTANT TRAINER NOTES
// ============================================================

/*
1. Absolute XPath starts with a single slash (/).

   Example:
   /html/body/div/form/input


2. Relative XPath starts with a double slash (//).

   Example:
   //input[@name='username']


3. XPath indexing starts from 1.

   Example:
   (//a)[1] -> First anchor element.


4. Playwright nth() indexing starts from 0.

   Example:
   links.nth(0) -> First matching element.


5. count() returns the number of matching elements.


6. getAttribute('href') returns the URL stored in the href
   attribute. It may be a relative URL rather than a complete URL.


7. textContent() can return null if an element has no text.


8. console.log(links) prints a Locator object, not the
   actual list of links. Use count(), nth(), and textContent()
   to inspect matching elements.


9. test.only():

   Runs only the test marked with test.only().
   Remove test.only() when you want to execute all tests.


10. In real automation projects, prefer stable locators such as
    getByRole(), getByLabel(), and getByPlaceholder() whenever
    appropriate. Relative XPath is also useful when needed.
*/