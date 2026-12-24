// DOM - Document Object Model
// The DOM is a programming interface that represents an HTML document
// as a tree structure of objects.

/*
HTML DOM STRUCTURE EXAMPLE:

<html>
    <body>
        <div>
            <span>Hello</span>
            <h1>Welcome</h1>
            <a href="https://example.com">Click Here</a>
        </div>
    </body>
</html>


============================================================
DOM CONCEPTS
============================================================

1. Tag:
   The name of an HTML element.
   Examples: input, button, div, span, h1, a, textarea.

2. Attribute:
   Provides additional information about an HTML element.
   Examples: id, class, name, type, placeholder, href, value.

3. Attribute Value:
   The value assigned to an attribute.
   Example: In id="username", id is the attribute name
   and username is the attribute value.

4. Text:
   The visible text inside an HTML element.
   Example: <h1>Welcome</h1>
   Here, Welcome is the text.

5. Link:
   The <a> tag is used to create a hyperlink.
   The href attribute specifies its destination.


============================================================
XPATH
============================================================

XPath stands for XML Path Language.
It is used to locate elements in an HTML or XML document.

Types of XPath:

1. Absolute XPath:
   Starts from the root of the document and follows a complete path.
   It is generally fragile when the page structure changes.

2. Relative XPath:
   Locates elements using tags, attributes, text, or relationships.
   It is generally more flexible than absolute XPath.


============================================================
XPATH BY ATTRIBUTE
============================================================

Syntax:
   //tagName[@attributeName='attributeValue']

Examples:
   //input[@name='username']
   //input[@type='password']
   //button[@type='submit']
   //input[@placeholder='First Name']
   //input[@value='Male']

Explanation of //input[@name='username']:

   //        - Searches for matching elements in the document.
   input     - HTML tag name.
   @name     - Attribute name.
   'username'- Attribute value.

============================================================
PLAYWRIGHT CODE
============================================================
*/

import { test, expect } from "@playwright/test";

// ============================================================
// TEST CASE 1 - XPATH BY ATTRIBUTE - ORANGEHRM
// ============================================================

test("XPath by Attribute - OrangeHRM", async ({ page }) => {

    // Navigate to the OrangeHRM login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Fill the username using XPath by attribute
    await page.locator("//input[@name='username']").fill("Admin");

    // Fill the password using XPath by attribute
    await page.locator("//input[@type='password']").fill("admin123");

    // Click the Login button using XPath by attribute
    await page.locator("//button[@type='submit']").click();

    // Verify that the dashboard URL is displayed
    await expect(page).toHaveURL(
        "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    );

    // Get and print the current page URL
    let currentURL = page.url();
    console.log("Current URL:", currentURL);

    // Locate the user dropdown
    let username = page.locator("//span[@class='oxd-userdropdown-tab']");

    // Verify that the user dropdown is visible
    await expect(username).toBeVisible();

});

// ============================================================
// TEST CASE 2 - XPATH BY ATTRIBUTE - AUTOMATION DEMO
// ============================================================

test("XPath by Attribute - Automation Demo", async ({ page }) => {

    // Navigate to the Registration page
    await page.goto("https://demo.automationtesting.in/Register.html");

    // Enter the first name
    await page.locator("//input[@placeholder='First Name']").fill("Rohit");

    // Enter the last name
    await page.locator("//input[@placeholder='Last Name']").fill("Patil");

    // Enter the address using the ng-model attribute
    await page.locator("//textarea[@ng-model='Adress']").fill("Pune");

    // Select the Male radio button using the value attribute
    await page.locator("//input[@value='Male']").click();

    // Verify that the Male radio button is selected
    await expect(page.locator("//input[@value='Male']")).toBeChecked();

});

/*
============================================================
PLAYWRIGHT METHOD USAGE THEORY
============================================================

1. page.goto(url)
   Purpose:
   Navigates to the specified URL.

   Example:
   await page.goto("https://example.com");


2. page.locator(xpath)
   Purpose:
   Creates a locator to identify matching elements.

   Example:
   page.locator("//input[@name='username']");


3. locator.fill(value)
   Purpose:
   Fills an input field or textarea with the specified value.

   Example:
   await page.locator("//input[@name='username']").fill("Admin");


4. locator.click()
   Purpose:
   Clicks the located element.

   Example:
   await page.locator("//button[@type='submit']").click();


5. page.url()
   Purpose:
   Returns the current page URL as a string.
   It is synchronous, so await is not required.

   Example:
   let currentURL = page.url();


6. expect(page).toHaveURL(expectedURL)
   Purpose:
   Verifies the current page URL.
   Automatically retries until the assertion passes or times out.

   Example:
   await expect(page).toHaveURL("https://example.com/");


7. expect(locator).toBeVisible()
   Purpose:
   Verifies that the located element is visible.

   Example:
   await expect(username).toBeVisible();


8. expect(locator).toBeChecked()
   Purpose:
   Verifies that a checkbox or radio button is selected.

   Example:
   await expect(page.locator("//input[@value='Male']")).toBeChecked();


============================================================
IMPORTANT CONCEPTS
============================================================

1. test:
   Used to define a test case.

2. expect:
   Used to validate the actual result against the expected result.

3. page:
   A Playwright fixture representing a browser tab.

4. async:
   Declares an asynchronous function.
   An async function always returns a Promise.

5. await:
   Waits for the awaited Promise's result before continuing
   inside the current async function.

6. Locator:
   Identifies an element on the page.
   It resolves the element when an action or assertion needs it.

7. Auto-waiting:
   Playwright automatically waits for the required conditions
   before performing supported actions and assertions.

============================================================
*/