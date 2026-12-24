import { test, expect } from "@playwright/test";

// ======================================================
// PLAYWRIGHT BUILT-IN LOCATORS
// ======================================================

/*
Playwright provides several built-in locators to identify
web elements without directly writing CSS or XPath.

1. getByRole()
2. getByLabel()
3. getByText()
4. getByPlaceholder()
5. getByAltText()
6. getByTitle()
7. getByTestId()
*/


// ======================================================
// 1. getByLabel()
// ======================================================

/*
getByLabel() is used to locate form controls using
their associated label.

Syntax:

page.getByLabel("Label Name");

Example:

page.getByLabel("Username").fill("tomsmith");

Important:
- It is useful for input fields associated with labels.
- The label can be connected using the HTML <label> tag.
- It can also work with aria-label and aria-labelledby.
*/

test("Login using getByLabel()", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/login");

    // Enter username
    await page.getByLabel("Username").fill("tomsmith");

    // Enter password
    await page.getByLabel("Password").fill("SuperSecretPassword!");

    // Click Login button
    await page.getByRole("button", { name: "Login" }).click();

    // Verify successful login
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");

    // Click Logout
    await page.getByRole("link", { name: "Logout" }).click();

    // Verify successful logout
    await expect(page.locator("#flash")).toContainText("You logged out of the secure area!");

});


// ======================================================
// 2. getByText()
// ======================================================

/*
getByText() is used to locate elements based on their
visible text content.

Syntax:

page.getByText("Visible Text");

Examples:

page.getByText("Login");
page.getByText("Forgotten password?");
page.getByText("Welcome");

Important:
- It is useful when an element does not have a convenient
  label, role, or placeholder.
- By default, matching is case-insensitive and can match
  partial text.
- Use exact: true for exact text matching.
*/

test("Using getByText()", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Locate text
    const text = page.getByText("Log in to Facebook", { exact: true });

    // Verify text is visible
    await expect(text).toBeVisible();

    // Verify exact text
    await expect(text).toHaveText("Log in to Facebook");

    // Click Forgot Password
    await page.getByText("Forgotten password?", { exact: true }).click();

});


// ======================================================
// 3. getByPlaceholder()
// ======================================================

/*
getByPlaceholder() is used to locate input elements
using their placeholder attribute.

Syntax:

page.getByPlaceholder("Placeholder Text");

Example HTML:

<input type="text" placeholder="Enter Username">

Playwright:

page.getByPlaceholder("Enter Username").fill("Admin");

Important:
- Placeholder is the hint displayed inside an input field.
- It is not the same as a label.
- Use it when the input has a reliable placeholder.
*/

test("Login using getByPlaceholder()", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Enter username
    await page.getByPlaceholder("Username").fill("Admin");

    // Enter password
    await page.getByPlaceholder("Password").fill("admin123");

    // Click Login
    await page.getByRole("button", { name: "Login" }).click();

    // Verify Dashboard
    await expect(
        page.getByRole("heading", { name: "Dashboard" })
    ).toBeVisible();

});


// ======================================================
// 4. getByAltText()
// ======================================================

/*
getByAltText() is used to locate images using their
alternative text (alt attribute).

HTML:

<img src="logo.png" alt="Company Logo">

Syntax:

page.getByAltText("Company Logo");

Important:
- The alt attribute provides alternative text for images.
- It is useful for identifying images and logos.
- It also helps screen-reader users understand images.
*/

test("Using getByAltText()", async ({ page }) => {

    await page.goto("https://playwright.dev/");

    // Locate Playwright logo
    const logo = page.getByAltText("Playwright logo");

    // Verify logo is visible
    await expect(logo).toBeVisible();

});


// ======================================================
// 5. getByTestId()
// ======================================================

/*
getByTestId() is used to locate elements using a
dedicated test ID attribute.

Default attribute:

data-testid

HTML:

<input type="text" data-testid="username">

Playwright:

page.getByTestId("username").fill("standard_user");

Important:
- Test IDs are generally added by developers.
- They are useful when an element does not have a
  reliable role, label, or placeholder.
- Test IDs are usually more stable than CSS classes
  that change frequently.
*/

test("Using getByTestId()", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    // Enter username
    await page.getByTestId("username").fill("standard_user");

    // Enter password
    await page.getByTestId("password").fill("secret_sauce");

    // Click Login
    await page.getByTestId("login-button").click();

    // Verify Products heading
    await expect(
        page.getByText("Products", { exact: true })
    ).toBeVisible();

});


// ======================================================
// 6. getByTitle()
// ======================================================

/*
getByTitle() is used to locate elements using their
title attribute.

HTML:

<button title="Close Window">X</button>

Syntax:

page.getByTitle("Close Window");

Example:

await page.getByTitle("Close Window").click();

Important:
- The title attribute usually provides additional
  information about an element.
- It can appear as a tooltip when the user hovers
  over the element.
*/

test("Using getByTitle()", async ({ page }) => {

    await page.setContent(`
        <button title="Close Window">X</button>
    `);

    // Locate button using title attribute
    await page.getByTitle("Close Window").click();

    // Verify button is available
    await expect(
        page.getByTitle("Close Window")
    ).toBeVisible();

});


// ======================================================
// PLAYWRIGHT CODEGEN
// ======================================================

/*
What is Playwright Codegen?

Playwright Codegen is a tool that records manual browser
interactions and automatically generates Playwright
automation code.

It helps beginners understand:
- How to navigate to a website.
- How to identify web elements.
- How to perform click and fill actions.
- How to generate locator code.
- How to generate basic assertions.

Command:

npx playwright codegen

Open a specific website:

npx playwright codegen https://www.saucedemo.com/

Generate code using JavaScript:

npx playwright codegen --target=javascript https://www.saucedemo.com/

Generate code using TypeScript:

npx playwright codegen --target=playwright-test https://www.saucedemo.com/

Save generated code to a file:

npx playwright codegen --target=playwright-test -o tests/login.spec.ts https://www.saucedemo.com/

Explanation:

npx:
Executes a package command.

playwright codegen:
Starts the Playwright Codegen tool.

--target=playwright-test:
Generates code compatible with Playwright Test Runner.

-o:
Specifies the output file where generated code is saved.

tests/login.spec.ts:
Path and filename of the generated test file.

Note:
Codegen generates an initial version of the test.
Always review the generated code, improve locators,
add meaningful assertions, and remove unnecessary steps.
*/


// ======================================================
// QUICK REVISION
// ======================================================

/*
1. getByRole()
   Locates elements using ARIA role and accessible name.

2. getByLabel()
   Locates form controls using their associated label.

3. getByText()
   Locates elements using visible text.

4. getByPlaceholder()
   Locates input elements using placeholder text.

5. getByAltText()
   Locates images using alternative text.

6. getByTestId()
   Locates elements using data-testid by default.

7. getByTitle()
   Locates elements using the title attribute.

Important:
All these methods return Locator objects.
Use await with asynchronous actions and assertions,
not when simply creating a locator.

Example:

const username = page.getByTestId("username");

await username.fill("Admin");

await expect(username).toHaveValue("Admin");
*/


// ======================================================
// INTERVIEW QUESTIONS
// ======================================================

/*
Q1. What is getByLabel()?

Answer:
It locates form controls using their associated label.

Q2. What is the difference between getByLabel() and
    getByPlaceholder()?

Answer:
getByLabel() uses the associated label, whereas
getByPlaceholder() uses the placeholder attribute.

Q3. What is getByText()?

Answer:
It locates elements based on visible text content.

Q4. What is getByAltText()?

Answer:
It locates images using their alt attribute.

Q5. What is getByTestId()?

Answer:
It locates elements using a dedicated test ID attribute,
which is data-testid by default.

Q6. What is getByTitle()?

Answer:
It locates elements using their title attribute.

Q7. What is Playwright Codegen?

Answer:
It records browser interactions and generates
Playwright automation code automatically.

Q8. How do you save Codegen output into a file?

Answer:
npx playwright codegen -o tests/login.spec.ts https://www.saucedemo.com/

Q9. Which locator is preferred in Playwright?

Answer:
Prefer user-facing locators such as getByRole(),
getByLabel(), and getByText() when they provide
reliable and unique identification.

Q10. Can we customize the test ID attribute?

Answer:
Yes. Playwright allows us to configure a custom
test ID attribute using testIdAttribute in the
Playwright configuration.
*/