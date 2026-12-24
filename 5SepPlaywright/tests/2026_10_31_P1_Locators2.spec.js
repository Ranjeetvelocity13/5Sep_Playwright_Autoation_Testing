// ============================================================
// CSS SELECTORS IN PLAYWRIGHT
// ============================================================

/*
WHAT IS CSS SELECTOR?

CSS stands for Cascading Style Sheets.

CSS selectors are patterns used to identify HTML elements
based on their ID, class, attributes, tag names, etc.

In Playwright, we can use CSS selectors with page.locator().

TYPES OF CSS SELECTORS:

1. CSS Selector by ID
2. Tag Name with ID
3. CSS Attribute Selector
4. Tag Name with Attribute Selector
5. CSS Class Selector
*/


// ============================================================
// 1. CSS SELECTOR BY ID
// ============================================================

/*
SYNTAX:

#idValue

Examples:

#name
#username
#password
#login-button

EXPLANATION:

# represents the ID selector.

If an HTML element has:

<input id="user-name">

We can locate it using:

#user-name
*/


// ============================================================
// 2. TAG NAME WITH ID
// ============================================================

/*
SYNTAX:

tagName#idValue

Examples:

input#user-name
input#password
button#login-button

EXPLANATION:

input      -> HTML tag name.
#user-name -> ID value.

Both conditions must match the same element.
*/


// ============================================================
// 3. CSS ATTRIBUTE SELECTOR
// ============================================================

/*
SYNTAX:

[attributeName='attributeValue']

Examples:

[id='user-name']
[id='password']
[name='username']
[type='password']
[placeholder='Username']

EXPLANATION:

Square brackets [] are used to locate elements
based on their HTML attributes.

The tag name is optional.
*/


// ============================================================
// 4. TAG NAME WITH ATTRIBUTE SELECTOR
// ============================================================

/*
SYNTAX:

tagName[attributeName='attributeValue']

Examples:

input[id='user-name']
input[id='password']
button[id='login-button']
input[type='password']

EXPLANATION:

Both the tag name and attribute condition must match.
*/


// ============================================================
// 5. CSS CLASS SELECTOR
// ============================================================

/*
SYNTAX:

.className

Examples:

.input_error
.submit-button
.btn_action

EXPLANATION:

A dot (.) represents a class selector.

HTML:

<input class="input_error">

CSS:

.input_error

IMPORTANT:

If an HTML element has multiple classes:

<button class="submit-button btn_action">

We can use:

.submit-button
.btn_action
.submit-button.btn_action

.submit-button.btn_action means the same element
must contain BOTH classes.
*/


// ============================================================
// PRACTICAL EXAMPLES - SAUCEDEMO APPLICATION
// ============================================================

import { test, expect } from "@playwright/test";

const BASE_URL = "https://www.saucedemo.com/";


// ============================================================
// TC-001 - CSS SELECTOR BY ID
// ============================================================

test("CSS Selector - ID", async ({ page }) => {

    await page.goto(BASE_URL);

    // Locate username using ID selector
    await page.locator("#user-name").fill("standard_user");

    // Locate password using ID selector
    await page.locator("#password").fill("secret_sauce");

    // Locate login button using ID selector
    await page.locator("#login-button").click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    await page.waitForTimeout(3000);
});


// ============================================================
// TC-002 - CSS SELECTOR USING TAG NAME WITH ID
// ============================================================

test("CSS Selector - TagName with ID value", async ({ page }) => {

    await page.goto(BASE_URL);

    // Tag name + ID
    await page.locator("input#user-name").fill("standard_user");

    await page.locator("input#password").fill("secret_sauce");

    await page.locator("input#login-button").click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);
});


// ============================================================
// TC-003 - CSS SELECTOR BY ATTRIBUTE
// ============================================================

test("CSS Selector - Attribute", async ({ page }) => {

    await page.goto(BASE_URL);

    // Locate elements using ID attribute
    await page.locator('[id="user-name"]').fill("standard_user");

    await page.locator('[id="password"]').fill("secret_sauce");

    await page.locator('[id="login-button"]').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    await page.waitForTimeout(3000);
});


// ============================================================
// TC-004 - CSS SELECTOR USING TAG NAME WITH ATTRIBUTE
// ============================================================

test("CSS Selector - Attribute with TagName", async ({ page }) => {

    await page.goto(BASE_URL);

    // Tag name + attribute selector
    await page.locator('input[id="user-name"]').fill("standard_user");

    await page.locator('input[id="password"]').fill("secret_sauce");

    await page.locator('input[id="login-button"]').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    await page.waitForTimeout(3000);
});


// ============================================================
// TC-005 - CSS SELECTOR BY CLASS VALUE
// ============================================================

test("CSS Selector - Class Value", async ({ page }) => {

    await page.goto(BASE_URL);

    /*
    .input_error:
    Selects elements having the input_error class.

    .first():
    Selects the first matching element.

    .last():
    Selects the last matching element.

    .submit-button.btn_action:
    Selects an element containing both classes.
    */

    // Locate username using class selector
    await page.locator(".input_error").first().fill("standard_user");

    // Locate password using attribute selector
    await page.locator('input[id="password"]').fill("secret_sauce");

    // Locate login button using two class selectors
    await page.locator(".submit-button.btn_action").click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    await page.waitForTimeout(3000);
});


// ============================================================
// 6. ADDITIONAL CSS SELECTORS
// ============================================================

/*
A. CSS SELECTOR BY MULTIPLE CLASSES

Syntax:
.class1.class2

Example:
.submit-button.btn_action


B. CSS SELECTOR BY ATTRIBUTE CONTAINS

Syntax:
[attributeName*='partialValue']

Example:
input[id*='user']


C. CSS SELECTOR BY ATTRIBUTE STARTS WITH

Syntax:
[attributeName^='value']

Example:
input[id^='user']


D. CSS SELECTOR BY ATTRIBUTE ENDS WITH

Syntax:
[attributeName$='value']

Example:
input[id$='name']


E. CSS SELECTOR BY DESCENDANT

Syntax:
parent child

Example:
form input

Selects input elements that are descendants of a form.


F. CSS SELECTOR BY DIRECT CHILD

Syntax:
parent > child

Example:
form > input

Selects input elements that are direct children of a form.


G. CSS SELECTOR BY INDEX

CSS uses :nth-child() and :nth-of-type().

Examples:

input:nth-of-type(1)
input:nth-of-type(2)
li:nth-child(3)

IMPORTANT:
CSS indexing starts from 1.

Playwright also provides:
locator.nth(0) -> First matching element
locator.nth(1) -> Second matching element

Playwright nth() indexing starts from 0.
*/


// ============================================================
// DIFFERENCE BETWEEN XPATH AND CSS SELECTOR
// ============================================================

/*
------------------------------------------------------------
XPATH
------------------------------------------------------------

1. XPath stands for XML Path Language.

2. Uses / and // for navigation.

3. Uses @ to identify attributes.

4. Supports text() function.

5. Supports parent-child relationships.

6. Supports XPath axes such as:
   parent
   child
   ancestor
   descendant
   following
   following-sibling
   preceding
   preceding-sibling

7. Useful for complex DOM navigation.

8. Can navigate both forward and backward in the DOM
   using axes.

EXAMPLES:

//input[@id='username']

//button[text()='Login']

//div[@class='login']//input

//label[text()='Username']/following-sibling::input


------------------------------------------------------------
CSS SELECTOR
------------------------------------------------------------

1. CSS stands for Cascading Style Sheets.

2. Uses # for ID.

3. Uses . for class.

4. Uses [] for attributes.

5. Does not provide XPath's text() function.

6. Supports parent-child and descendant relationships.

7. Supports attribute matching and pseudo-classes.

8. Standard CSS selectors do not provide XPath-style
   parent and sibling axes for backward navigation.

9. Generally simple and easy to read.

EXAMPLES:

#username

.username

input[id='username']

button[type='submit']

form input


------------------------------------------------------------
QUICK COMPARISON
------------------------------------------------------------

Feature                 XPath             CSS

ID selector             @id               #id
Class selector          @class            .class
Attribute selector      [@id='x']         [id='x']
Text matching           text()            No standard text()
Parent navigation       Supported        No standard parent axis
Child navigation        Supported        Supported
Descendant navigation   Supported        Supported
Sibling navigation      Supported        Supported
Backward navigation    Supported        Limited
Complex DOM navigation  Very flexible    More limited
*/


// ============================================================
// IMPORTANT PLAYWRIGHT METHODS
// ============================================================

/*
1. page.locator():
   Locates elements using CSS or XPath.

2. fill():
   Enters text into an input field.

3. click():
   Clicks an element.

4. first():
   Selects the first matching element.

5. last():
   Selects the last matching element.

6. nth(index):
   Selects an element using zero-based indexing.

7. count():
   Returns the number of matching elements.

8. toBeVisible():
   Verifies that an element is visible.

9. toHaveURL():
   Verifies the current page URL.

10. await:
    Waits for an asynchronous operation to complete.
*/


// ============================================================
// INTERVIEW QUESTIONS
// ============================================================

/*
Q1. What is a CSS selector?

Answer:
A CSS selector is a pattern used to identify HTML elements
based on ID, class, tag name, attributes, and other conditions.

Q2. How do you locate an element using ID?

Answer:
Use # followed by the ID value.

Example:
#username

Q3. How do you locate an element using a class?

Answer:
Use a dot followed by the class name.

Example:
.username

Q4. How do you locate an element using an attribute?

Answer:
Use square brackets.

Example:
input[type='password']

Q5. Can CSS selectors locate elements using text?

Answer:
Standard CSS selectors do not provide XPath's text()
function. In Playwright, getByText() can be used for
text-based element location.

Q6. Which is better, XPath or CSS?

Answer:
Neither is always better. Use the simplest stable locator
for the application. CSS is useful for attribute-based
selection, while XPath is useful for complex DOM traversal.

Q7. What is the difference between .first() and .nth(0)?

Answer:
Both select the first matching element in Playwright.

Q8. What does .submit-button.btn_action mean?

Answer:
It selects an element that contains both submit-button
and btn_action classes.
*/


// ============================================================
// QUICK REVISION
// ============================================================

/*
ID:
#user-name

TAG NAME WITH ID:
input#user-name

ATTRIBUTE:
[id='user-name']

TAG NAME WITH ATTRIBUTE:
input[id='user-name']

CLASS:
.input_error

MULTIPLE CLASSES:
.submit-button.btn_action

ATTRIBUTE CONTAINS:
[id*='user']

ATTRIBUTE STARTS WITH:
[id^='user']

ATTRIBUTE ENDS WITH:
[id$='name']

DESCENDANT:
form input

DIRECT CHILD:
form > input
*/