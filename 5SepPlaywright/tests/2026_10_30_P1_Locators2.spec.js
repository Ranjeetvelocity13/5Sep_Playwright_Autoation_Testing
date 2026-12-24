// ============================================================
// XPATH CONTAINS BY ATTRIBUTE
// ============================================================

/*
WHAT IS CONTAINS BY ATTRIBUTE?

contains() is an XPath function used to locate an element
using a partial attribute value.

It is useful when:
1. The complete attribute value is dynamic.
2. The attribute value is long.
3. We know only a part of the attribute value.

SYNTAX:

//tagName[contains(@attributeName,'partialValue')]

Examples:

//input[contains(@name,'email')]
//input[contains(@name,'pass')]
//input[contains(@placeholder,'User')]
//button[contains(@class,'submit')]
//a[contains(@href,'login')]

EXPLANATION:

//       -> Search anywhere in the DOM.
//input   -> HTML tag name.
//contains() -> Matches a partial value.
//@name   -> Attribute name.
//'email' -> Partial attribute value.

IMPORTANT:
Correct spelling: contains()
Incorrect spelling: constains()
*/


// ============================================================
// EXAMPLE 1 - FACEBOOK LOGIN USING XPATH
// ============================================================

import { test, expect } from "@playwright/test";

test("Facebook - XPath contains by attribute", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Locate the email field using partial name attribute
    const email = page.locator(
        "//input[contains(@name,'email')]"
    );

    // Enter test data
    await email.fill("Testuser");

    // Locate the password field using partial name attribute
    const password = page.locator(
        "//input[contains(@name,'pass')]"
    );

    // Enter test data
    await password.fill("Testuser");

    // Locate the Login button using exact text
    const loginButton = page.locator(
        "//span[text()='Log in']"
    );

    // Click the Login button
    await loginButton.click();

    // Note: This example demonstrates locator syntax.
    // Use only an authorized test account and test environment.
});


// ============================================================
// XPATH BY INDEX
// ============================================================

/*
WHAT IS XPATH BY INDEX?

XPath by index is used when multiple elements match the same
XPath expression and we want to select a particular element
based on its position.

SYNTAX:

(xpathExpression)[indexNumber]

Example:

(//a[@class='nav-a'])[6]

EXPLANATION:

//a                 -> Select all matching anchor elements.
[@class='nav-a']    -> Filter by class attribute.
[6]                 -> Select the sixth matching element.

IMPORTANT:
1. XPath indexing starts from 1, not 0.
2. Always use parentheses around the complete XPath expression
   before applying an index.
3. Index-based XPath can be fragile if the page structure
   or number of matching elements changes.
*/


// ============================================================
// EXAMPLE 2 - AMAZON USING XPATH BY INDEX
// ============================================================

test("Amazon - XPath by index", async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    await page.waitForTimeout(4000);

    // Select the sixth matching anchor element
    const mobileLink = page.locator(
        '(//a[@class="nav-a  "])[6]'
    );

    // Verify that the element is visible
    await expect(mobileLink).toBeVisible();

    // Click the selected link
    await mobileLink.click();

    // Verify that the URL contains the expected word
    await expect(page).toHaveURL(/mobile/);

    await page.waitForTimeout(4000);
});


// ============================================================
// IMPORTANT POINTS FOR STUDENTS
// ============================================================

/*
1. XPath contains by attribute:

   //input[contains(@name,'email')]


2. XPath contains by text:

   //span[contains(text(),'Log in')]


3. XPath by exact text:

   //span[text()='Log in']


4. XPath by index:

   (//a[@class='nav-a'])[6]


5. XPath index starts from 1:

   (//a)[1] -> First anchor element
   (//a)[2] -> Second anchor element
   (//a)[3] -> Third anchor element


6. Why do we use parentheses?

   Incorrect:
   //a[@class='nav-a'][6]

   This selects the sixth matching child position for each
   relevant context, rather than necessarily the sixth
   matching anchor in the complete result.

   To select the sixth element from the complete matching
   result, use:

   (//a[@class='nav-a'])[6]


7. Playwright locator:

   page.locator() is used to identify elements.


8. fill():

   Used to enter text into input fields.


9. click():

   Used to perform a click action.


10. toHaveURL():

    Used to verify the current page URL.
    It automatically retries until the assertion passes
    or the timeout is reached.


11. test.only():

    Executes only the test marked with test.only().
    Remove it when you want to execute all tests.
*/


// ============================================================
// QUICK REVISION
// ============================================================

/*
XPath by Attribute:
 //input[@name='email']

XPath by Text:
 //span[text()='Log in']

XPath Contains by Text:
 //span[contains(text(),'Log')]

XPath Contains by Attribute:
 //input[contains(@name,'email')]

XPath by Index:
 (//a[@class='nav-a'])[6]
*/