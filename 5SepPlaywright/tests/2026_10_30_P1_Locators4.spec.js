// ============================================================
// ABSOLUTE XPATH VS RELATIVE XPATH
// ============================================================

/*
WHAT IS XPATH?

XPath stands for XML Path Language.

It is used to locate elements in an HTML or XML document.

There are two commonly discussed XPath approaches:

1. Absolute XPath
2. Relative XPath


// ============================================================
// 1. ABSOLUTE XPATH
// ============================================================

DEFINITION:

Absolute XPath starts locating an element from the root
of the HTML document.

It follows the complete path from the root HTML element
to the target element.

CHARACTERISTICS:

1. Starts with a single forward slash (/).
2. Begins from the root HTML element.
3. Follows the complete DOM hierarchy.
4. Usually produces a long XPath expression.
5. Difficult to maintain.
6. If the DOM structure changes, the XPath may break.
7. Generally not recommended for automation frameworks.

SYNTAX:

/html/body/div/div/div/input

EXAMPLE:

/html/body/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div[3]/div/div/div/div/div/div/div/div/div[2]/form/div/div/div/div[1]/div/div/div/input

EXPLANATION:

/html       -> Starts from the HTML root element.
/body       -> Moves to the body element.
/div        -> Moves to the specified child div.
/form       -> Moves to the form element.
/input      -> Identifies the input element.

NOTE:
The exact path depends on the page's DOM structure.
The long XPath above is only an example from a page structure;
it may change over time.


// ============================================================
// 2. RELATIVE XPATH
// ============================================================

DEFINITION:

Relative XPath locates an element using a selected part
of the DOM rather than starting from the root.

It can locate elements from anywhere in the document.

CHARACTERISTICS:

1. Starts with a double forward slash (//).
2. Does not require the complete DOM hierarchy.
3. Usually shorter and easier to understand.
4. Easier to maintain when unrelated DOM sections change.
5. Can use attributes, text, and other conditions.
6. Generally preferred for automation testing.

SYNTAX:

//tagName[@attributeName='attributeValue']

EXAMPLES:

//input[@id='email']

//input[@name='email']

//button[@type='submit']

//a[text()='Forgot Password?']

//input[contains(@placeholder,'Email')]

NOTE:
Relative XPath is not automatically immune to DOM changes.
If the target element's attributes, text, or relevant structure
change, the XPath may also break.

*/


// ============================================================
// 3. PRACTICAL EXAMPLE - FACEBOOK LOGIN PAGE
// ============================================================

import { test, expect } from "@playwright/test";

test("TC-001 - Verify Facebook login page using XPath", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // --------------------------------------------------------
    // ABSOLUTE XPATH
    // --------------------------------------------------------

    /*
    Absolute XPath:
    Starts from the HTML root and follows the complete DOM path.

    Example:
    /html/body/div/div/div/div/div/div/div/input

    Absolute XPath is generally fragile because the DOM
    hierarchy can change.
    */

    // Example only: the exact path may change.
    // const emailAbsolute = page.locator(
    //     "/html/body/div/div/div/div/div/div/div/input"
    // );


    // --------------------------------------------------------
    // RELATIVE XPATH BY ATTRIBUTE
    // --------------------------------------------------------

    /*
    Relative XPath:
    Locates the email input using its name attribute.

    This is generally more maintainable than a long
    absolute XPath.
    */

    const emailInput = page.locator(
        "//input[@name='email']"
    );

    // Verify that the email field is visible
    await expect(emailInput).toBeVisible();

    // Enter test data
    await emailInput.fill("TestUser");

    console.log("Email entered successfully");

    await page.waitForTimeout(4000);
});


// ============================================================
// 4. DIFFERENCE BETWEEN ABSOLUTE AND RELATIVE XPATH
// ============================================================

/*
------------------------------------------------------------
ABSOLUTE XPATH
------------------------------------------------------------

1. Starts with /
2. Starts from the root HTML element.
3. Uses the complete DOM path.
4. Usually long.
5. Difficult to maintain.
6. More sensitive to DOM hierarchy changes.
7. Generally avoided in automation frameworks.

Example:
/html/body/div/div/form/div/input


------------------------------------------------------------
RELATIVE XPATH
------------------------------------------------------------

1. Starts with //
2. Can locate an element from anywhere in the document.
3. Uses attributes, text, or other conditions.
4. Usually shorter.
5. Easier to maintain.
6. Less dependent on the complete DOM hierarchy.
7. Generally preferred in automation frameworks.

Example:
//input[@name='email']


// ============================================================
// 5. INTERVIEW QUESTIONS
// ============================================================

Q1. What is Absolute XPath?

Answer:
Absolute XPath is an XPath expression that starts from
the root HTML element and follows the complete DOM path
to locate an element.

Q2. What is Relative XPath?

Answer:
Relative XPath is an XPath expression that locates an
element using a selected part of the DOM without following
the complete path from the root.

Q3. Which XPath is preferred in automation testing?

Answer:
Relative XPath is generally preferred because it is shorter,
easier to maintain, and less dependent on the complete
DOM hierarchy.

Q4. What is the main disadvantage of Absolute XPath?

Answer:
If the DOM hierarchy changes, the absolute XPath can break.

Q5. What is the difference between / and //?

Answer:

/  -> Selects from the root or a direct child step.
/* -> Selects a direct child element in XPath.

/* Example:
 /html/body

// -> Searches for matching elements at any descendant level.

/* Example:
 //input[@name='email']

IMPORTANT:
A single slash does not always mean absolute XPath by itself.
The full expression's starting context determines whether
it is absolute or relative.
*/



test("TC-001 - Verify Facebook Login using Absolute XPath", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    /*
    Absolute XPath

    Starts from the root HTML element and follows the complete
    DOM hierarchy to reach the input field.
    */

    const username = page.locator("xpath=/html/body/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div[3]//div/div/div/div/div/div/div/div/div[2]/form/div/div/div/div[1]/div/div/div/input");
    const password = page.locator("xpath=/html/body/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div/div[3]//div/div/div/div/div/div/div/div/div[2]/form/div/div/div/div[2]/div/div/div/input");

    await username.fill("test@gmail.com");
    await password.fill("Test@1234");
});


