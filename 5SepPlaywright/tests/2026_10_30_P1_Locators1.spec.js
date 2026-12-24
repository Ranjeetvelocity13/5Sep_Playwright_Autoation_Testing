// ============================================================
// XPATH LOCATORS IN PLAYWRIGHT
// ============================================================

/*
WHAT IS XPATH?

XPath stands for XML Path Language.

It is used to locate elements in an HTML or XML document.

In Playwright, XPath can be used with page.locator().

------------------------------------------------------------
1. XPATH BY ATTRIBUTE
------------------------------------------------------------

Syntax:
 //tagname[@attribute='value']

Examples:
 //input[@name='username']
 //input[@placeholder='Username']
 //button[@type='submit']
 //a[@href='https://example.com']

Explanation:
1. // means search anywhere in the DOM.
2. tagname represents the HTML element.
3. @ represents an attribute.
4. attribute='value' identifies the required element.

------------------------------------------------------------
2. XPATH BY TEXT
------------------------------------------------------------

Syntax:
 //tagname[text()='value']

Examples:
 //button[text()='Login']
 //h1[text()='Dashboard']
 //a[text()='Forgot Password?']

Explanation:
text() is used to identify an element using its exact
direct text content.

------------------------------------------------------------
3. XPATH CONTAINS BY TEXT
------------------------------------------------------------

Syntax:
 //tagname[contains(text(),'partialValue')]

Examples:
 //a[contains(text(),'OrangeHRM')]
 //button[contains(text(),'Log')]
 //h4[contains(text(),'Accepted usernames')]

Explanation:
contains() is used when we want to locate an element
using partial text instead of the complete text.

For example:

 //a[contains(text(),'OrangeHRM, I')]

This can match an anchor element containing the text
"OrangeHRM, Inc".

IMPORTANT:
The correct spelling is contains(), not constains().
*/


// ============================================================
// EXAMPLE 1 - XPATH CONTAINS BY TEXT
// ============================================================

import { test, expect } from "@playwright/test";

test("XPath contains by text", async ({ page }) => {

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    // Locate the anchor element using partial text
    const link = page.locator(
        "//a[contains(text(),'OrangeHRM, I')]"
    );

    // Verify that the element is visible
    await expect(link).toBeVisible();

    // Click the link
    await link.click();

    // Wait for the page navigation to complete if required
    await page.waitForTimeout(5000);
});


// ============================================================
// EXAMPLE 2 - XPATH CONTAINS BY TEXT WITH ASSERTION
// ============================================================

test("Verify text using XPath contains", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    // Locate the h4 element using partial text
    const text = page.locator(
        "//h4[contains(text(),'Accepted usernames are:')]"
    );

    // Print the locator's actual text content
    console.log(await text.textContent());

    // Verify the exact text
    await expect(text).toHaveText("Accepted usernames are:");

    // Verify that the element is visible
    await expect(text).toBeVisible();
});


// ============================================================
// EXAMPLE 3 - FACEBOOK LINK USING XPATH
// ============================================================

test("Facebook - XPath contains by text", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    await page.waitForTimeout(4000);

    // Locate the link using partial text
    const link = page.locator(
        "//a[contains(text(),'Contact uploading and non-users')]"
    );

    // Verify the link is visible before clicking
    await expect(link).toBeVisible();

    // Click the link
    await link.click();

    await page.waitForTimeout(4000);
});


// ============================================================
// IMPORTANT CONCEPTS FOR STUDENTS
// ============================================================

/*
1. page.locator():
   Used to locate an element on the web page.

   Example:
   const element = page.locator("//input[@name='username']");


2. console.log(locator):
   Prints the locator object, not the actual element text.

   Incorrect:
   console.log(text);

   Correct:
   console.log(await text.textContent());


3. textContent():
   Returns the text content of the element.
   It returns a Promise<string | null>, so use await.


4. toHaveText():
   Playwright assertion that checks the element's text.
   It automatically retries until the assertion passes
   or the assertion timeout is reached.


5. toBeVisible():
   Checks whether the element is visible.


6. click():
   Performs a click action on the located element.


7. waitForTimeout():
   Pauses execution for the specified number of milliseconds.
   Example: waitForTimeout(5000) means wait for 5 seconds.

   Avoid unnecessary fixed waits in real automation tests.
   Prefer Playwright's auto-waiting and web-first assertions.


8. test.only():
   Runs only the test marked with test.only().
   Other tests in the file will be skipped.

   Remove test.only() when you want to execute all tests.


9. XPath contains():
   Useful when complete text is dynamic or when only a
   partial text value is known.


10. XPath text():
    Useful when the exact direct text of an element is known.
*/


// ============================================================
// QUICK REVISION
// ============================================================

/*
XPath by Attribute:
 //input[@name='username']

XPath by Exact Text:
 //button[text()='Login']

XPath Contains by Text:
 //a[contains(text(),'OrangeHRM')]

XPath Contains by Attribute:
 //input[contains(@placeholder,'User')]

XPath Contains by Class:
 //div[contains(@class,'login')]

XPath Contains by ID:
 //input[contains(@id,'username')]
*/