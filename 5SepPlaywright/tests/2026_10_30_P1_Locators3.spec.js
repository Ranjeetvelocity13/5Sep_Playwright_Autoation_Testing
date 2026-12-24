// ============================================================
// XPATH LOCATORS - YAHOO LOGIN PAGE
// ============================================================

/*
TYPES OF XPATH COVERED:

1. XPath by Attribute
2. XPath by Exact Text
3. XPath Contains by Text
4. XPath Contains by Attribute
5. XPath by Index

BASE URL:
https://login.yahoo.com/

WHAT IS XPATH?

XPath stands for XML Path Language.
It is used to locate elements in an HTML or XML document.

In Playwright, we can use XPath with page.locator().
*/

import { test, expect } from "@playwright/test";

const BASE_URL = "https://login.yahoo.com/";


// ============================================================
// TC-001 - VERIFY LOGIN PAGE LOADS SUCCESSFULLY
// ============================================================

test("TC-001 - Verify login page loads successfully", async ({ page }) => {

    await page.goto(BASE_URL);

    // Get the current page title
    const title = await page.title();

    console.log("Page Title:", title);

    // Verify page title contains Yahoo
    await expect(page).toHaveTitle(/Yahoo/);
});

/*
THEORY:

page.title():
Returns the current page title as a Promise<string>.

toHaveTitle():
Playwright web-first assertion used to verify the page title.

IMPORTANT CORRECTION:
Incorrect:
await expect(title).toHaveTitle(/Yahoo/);

Correct:
await expect(page).toHaveTitle(/Yahoo/);

Because toHaveTitle() is an assertion on the Page object,
not on a string value.
*/


// ============================================================
// TC-002 - VERIFY EMAIL INPUT FIELD USING XPATH ATTRIBUTE
// ============================================================

test("TC-002 - Verify email input field", async ({ page }) => {

    await page.goto(BASE_URL);

    // XPath by attribute
    const emailInput = page.locator("//input[@id='username']");

    // Verify email field is visible
    await expect(emailInput).toBeVisible();

    console.log("Email input field found using XPath by attribute");
});

/*
XPATH BY ATTRIBUTE:

Syntax:
 //tagName[@attributeName='attributeValue']

Example:
 //input[@id='username']

Explanation:
 //       -> Search anywhere in the DOM.
 input    -> HTML tag name.
 @id      -> Attribute name.
 username -> Attribute value.
*/


// ============================================================
// TC-003 - VERIFY NEXT BUTTON USING XPATH BY TEXT
// ============================================================

test("TC-003 - Verify Next button using XPath by text", async ({ page }) => {

    await page.goto(BASE_URL);

    // XPath by exact text
    const nextButton = page.locator("//span[text()='Next']");

    // Verify Next button is enabled
    await expect(nextButton).toBeEnabled();

    console.log("Next button found using XPath by text");
});

/*
XPATH BY TEXT:

Syntax:
 //tagName[text()='textValue']

Example:
 //span[text()='Next']

Explanation:
text() is used to locate an element using its exact
direct text content.
*/


// ============================================================
// TC-004 - VERIFY NEXT BUTTON USING CONTAINS BY TEXT
// ============================================================

test("TC-004 - Verify Next button using contains by text", async ({ page }) => {

    await page.goto(BASE_URL);

    // XPath contains by text
    const nextButton = page.locator(
        "//span[contains(text(),'Next')]"
    );

    // Verify Next button is enabled
    await expect(nextButton).toBeEnabled();

    console.log("Next button found using XPath contains by text");
});

/*
XPATH CONTAINS BY TEXT:

Syntax:
 //tagName[contains(text(),'partialText')]

Example:
 //span[contains(text(),'Nex')]

Explanation:
contains() locates an element using partial text.

It is useful when the complete text is dynamic or
when only a portion of the text is known.
*/


// ============================================================
// TC-005 - VERIFY VALIDATION MESSAGE USING CONTAINS
// ============================================================

test("TC-005 - Verify validation message for empty email", async ({ page }) => {

    await page.goto(BASE_URL);

    // Locate Next button using contains by text
    const nextButton = page.locator(
        "//span[contains(text(),'Next')]"
    );

    // Click Next without entering an email address
    await nextButton.click();

    // Locate validation message using contains by attribute
    const errorMessage = page.locator(
        "//p[contains(@id,'username-error')]"
    );

    // Verify validation message
    await expect(errorMessage).toHaveText("This is required.");

    // Print validation message
    console.log(
        "Validation message:",
        await errorMessage.textContent()
    );
});

/*
XPATH CONTAINS BY ATTRIBUTE:

Syntax:
 //tagName[contains(@attributeName,'partialValue')]

Example:
 //p[contains(@id,'username-error')]

Explanation:
@id identifies the id attribute.
contains() searches for a partial attribute value.

This is useful when the complete attribute value
is not known or is dynamic.
*/


// ============================================================
// XPATH BY INDEX - SYNTAX AND EXAMPLES
// ============================================================

/*
XPath by index is used when multiple elements match
the same XPath expression and we want to select
a particular element based on its position.

Syntax:
(xpathExpression)[indexNumber]

Examples:

(//input)[1]  -> First input element
(//input)[2]  -> Second input element
(//button)[1] -> First button element
(//a)[3]      -> Third anchor element

IMPORTANT:
1. XPath indexing starts from 1, not 0.
2. Use parentheses to select an element from the complete
   matching result.
3. Index-based XPath can be fragile if the page structure
   changes.

Example locator:

const firstInput = page.locator("(//input)[1]");
*/


// ============================================================
// IMPORTANT PLAYWRIGHT METHODS
// ============================================================

/*
1. page.goto(url)
   Navigates to the specified URL.

2. page.title()
   Returns the current page title.

3. page.locator(xpath)
   Locates an element using XPath.

4. toBeVisible()
   Verifies that an element is visible.

5. toBeEnabled()
   Verifies that an element is enabled.

6. toHaveText()
   Verifies the text content of an element.

7. toHaveTitle()
   Verifies the page title.

8. textContent()
   Returns the text content of an element.
   It returns a Promise, so use await.

9. click()
   Performs a click action on an element.

10. test()
    Defines a Playwright test case.

11. test.only()
    Executes only the selected test.
    Remove it when you want to execute all tests.
*/


// ============================================================
// IMPORTANT TRAINER NOTES
// ============================================================

/*
1. Use page.locator() to create a Locator.
2. You do not need to use await before page.locator().
   Locator creation is synchronous.

   Correct:
   const emailInput = page.locator("//input[@id='username']");

   Also valid, but unnecessary:
   const emailInput = await page.locator("//input[@id='username']");


3. Use await with asynchronous actions and assertions.

   Examples:
   await page.goto(BASE_URL);
   await emailInput.fill("test@yahoo.com");
   await nextButton.click();
   await expect(emailInput).toBeVisible();


4. Prefer Playwright web-first assertions because they
   automatically retry until the condition is met
   or the assertion timeout is reached.


5. XPath is supported in Playwright, but for real projects,
   prefer stable locators such as getByRole(), getByLabel(),
   and getByPlaceholder() when appropriate.


6. Yahoo may change its page structure, text, and validation
   messages. If a test fails, inspect the current DOM and
   update the locator or expected message accordingly.
*/