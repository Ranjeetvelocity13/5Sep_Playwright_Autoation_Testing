// ============================================================
// PLAYWRIGHT BUILT-IN LOCATORS
// ============================================================

/*
WHAT ARE PLAYWRIGHT BUILT-IN LOCATORS?

Playwright provides built-in locator methods to identify
web elements using user-facing attributes such as:

1. Role
2. Accessible Name
3. Label
4. Placeholder
5. Text
6. Test ID
7. Alt Text

Built-in locators are generally recommended because they
make automation scripts more readable, reliable, and
closer to how users interact with an application.

TYPES OF PLAYWRIGHT BUILT-IN LOCATORS:

1. getByRole()
2. getByLabel()
3. getByPlaceholder()
4. getByText()
5. getByAltText()
6. getByTitle()
7. getByTestId()
*/


// ============================================================
// 1. getByRole()
// ============================================================

/*
WHAT IS getByRole()?

getByRole() locates an element using its ARIA role
and accessible name.

ARIA stands for Accessible Rich Internet Applications.

It helps assistive technologies, such as screen readers,
understand the purpose and meaning of web elements.

SYNTAX:

page.getByRole(role, { name: "Accessible Name" });

EXAMPLES:

page.getByRole("button", { name: "Login" });

page.getByRole("textbox", { name: "Username" });

page.getByRole("link", { name: "Forgot Password?" });

page.getByRole("checkbox", { name: "Remember Me" });

page.getByRole("heading", { name: "Dashboard" });

IMPORTANT:

Role identifies WHAT type of element it is.

Accessible name identifies WHICH element we want.

Example:

getByRole("button", { name: "Login" })

button -> Role
Login  -> Accessible name
*/


// ============================================================
// EXAMPLE 1 - getByRole()
// ORANGEHRM APPLICATION
// ============================================================

import { test, expect } from "@playwright/test";

test("TC-001 - Verify OrangeHRM login using getByRole", async ({ page }) => {

    await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );

    // Locate username textbox using accessible role and name
    const username = page.getByRole("textbox", {
        name: "Username"
    });

    // Locate password textbox using accessible role and name
    const password = page.getByRole("textbox", {
        name: "Password"
    });

    // Enter username
    await username.fill("Admin");

    // Enter password
    await password.fill("admin123");

    // Locate Login button using role and accessible name
    const loginButton = page.getByRole("button", {
        name: "Login"
    });

    // Click Login button
    await loginButton.click();

    // Verify successful login
    await expect(page).toHaveURL(/dashboard/);

    console.log("Login successful");
});


// ============================================================
// 2. getByLabel()
// ============================================================

/*
WHAT IS getByLabel()?

getByLabel() locates form controls using their associated
label text.

SYNTAX:

page.getByLabel("Label Text");

EXAMPLES:

page.getByLabel("Email");

page.getByLabel("Password");

page.getByLabel("Remember me");

HTML EXAMPLE:

<label for="email">Email</label>
<input id="email" type="text">

Playwright:

page.getByLabel("Email").fill("test@gmail.com");

IMPORTANT:

The label must be properly associated with the form control.
*/


// ============================================================
// 3. getByPlaceholder()
// ============================================================

/*
WHAT IS getByPlaceholder()?

It locates input fields using their placeholder attribute.

SYNTAX:

page.getByPlaceholder("Placeholder Text");

HTML:

<input placeholder="Enter your email">

PLAYWRIGHT:

page.getByPlaceholder("Enter your email")
    .fill("test@gmail.com");

EXAMPLES:

page.getByPlaceholder("Username");

page.getByPlaceholder("Password");

page.getByPlaceholder("Search...");
*/


// ============================================================
// 4. getByText()
// ============================================================

/*
WHAT IS getByText()?

getByText() locates elements using their visible text.

SYNTAX:

page.getByText("Text Value");

EXAMPLES:

page.getByText("Welcome");

page.getByText("Login");

page.getByText("Dashboard");

PARTIAL TEXT:

page.getByText("Welcome", { exact: false });

EXACT TEXT:

page.getByText("Welcome", { exact: true });

IMPORTANT:

By default, getByText() performs substring matching.
Use exact: true when you want an exact text match.
*/


// ============================================================
// 5. getByAltText()
// ============================================================

/*
WHAT IS getByAltText()?

getByAltText() locates elements using their alternative text.

It is commonly used for images.

HTML:

<img src="logo.png" alt="Company Logo">

PLAYWRIGHT:

page.getByAltText("Company Logo");

EXAMPLES:

page.getByAltText("Profile Picture");

page.getByAltText("Company Logo");

page.getByAltText("Shopping Cart");
*/


// ============================================================
// 6. getByTitle()
// ============================================================

/*
WHAT IS getByTitle()?

getByTitle() locates an element using its title attribute.

HTML:

<button title="Close Window">X</button>

PLAYWRIGHT:

page.getByTitle("Close Window");

EXAMPLES:

page.getByTitle("Search");

page.getByTitle("Close Window");
*/


// ============================================================
// 7. getByTestId()
// ============================================================

/*
WHAT IS getByTestId()?

getByTestId() locates an element using a dedicated
test ID attribute.

HTML:

<button data-testid="login-button">Login</button>

PLAYWRIGHT:

page.getByTestId("login-button");

EXAMPLES:

page.getByTestId("submit-button");

page.getByTestId("username-field");

page.getByTestId("delete-button");

IMPORTANT:

By default, Playwright uses the data-testid attribute.

We can configure a different test ID attribute
in playwright.config.ts.
*/


// ============================================================
// COMMON ARIA ROLES
// ============================================================

/*
HTML ELEMENT                  COMMON ARIA ROLE
--------------------------------------------------

<button>                      button

<input type="text">           textbox

<input type="email">          textbox

<input type="password">       textbox

<input type="checkbox">       checkbox

<input type="radio">          radio

<a href="...">                link

<select>                      combobox

<h1>, <h2>, <h3>               heading

<img alt="...">               img

<table>                       table

<tr>                          row

<th>                          columnheader

<td>                          cell

<textarea>                    textbox


IMPORTANT:

The accessible role depends on the HTML element,
its attributes, and ARIA semantics.

For example:
<input type="checkbox"> -> checkbox
<input type="radio">    -> radio
<input type="password"> -> textbox

A password input is not a separate password ARIA role.
*/


// ============================================================
// EXAMPLE 2 - DIFFERENT BUILT-IN LOCATORS
// ============================================================

test("TC-002 - Demonstrate Playwright built-in locators", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    // getByPlaceholder()
    await page.getByPlaceholder("Username").fill("standard_user");

    // getByPlaceholder()
    await page.getByPlaceholder("Password").fill("secret_sauce");

    // getByRole()
    await page.getByRole("button", { name: "Login" }).click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);
});


// ============================================================
// EXAMPLE 3 - LOCATING ELEMENTS USING ROLE
// ============================================================

test("TC-003 - Verify elements using ARIA roles", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    // Verify username textbox
    await expect(
        page.getByRole("textbox", { name: "Username" })
    ).toBeVisible();

    // Verify password textbox
    await expect(
        page.getByRole("textbox", { name: "Password" })
    ).toBeVisible();

    // Verify login button
    await expect(
        page.getByRole("button", { name: "Login" })
    ).toBeVisible();
});


// ============================================================
// IMPORTANT PLAYWRIGHT CONCEPTS
// ============================================================

/*
1. Role:
   Defines the purpose of an element.

2. Accessible Name:
   The name exposed to accessibility APIs, often derived
   from a label, text, alt text, or ARIA attribute.

3. ARIA:
   Accessible Rich Internet Applications.

4. Locator:
   An object used to find and interact with web elements.

5. fill():
   Enters text into an input field.

6. click():
   Clicks an element.

7. toBeVisible():
   Verifies that an element is visible.

8. toHaveURL():
   Verifies the current page URL.

9. exact:
   Controls whether text matching must be exact.

10. test.only():
    Executes only the selected test.
    Remove it when you want to execute all tests.
*/


// ============================================================
// INTERVIEW QUESTIONS
// ============================================================

/*
Q1. What are Playwright built-in locators?

Answer:
Built-in locators are methods provided by Playwright
to locate elements using user-facing attributes such as
role, label, placeholder, text, title, alt text, and test ID.

Q2. What is getByRole()?

Answer:
It locates elements using their ARIA role and accessible name.

Q3. What is ARIA?

Answer:
ARIA stands for Accessible Rich Internet Applications.
It improves accessibility by providing semantic information
about web elements.

Q4. What is an accessible name?

Answer:
It is the name exposed to accessibility APIs to identify
the purpose of an element.

Q5. What is the difference between getByRole() and getByText()?

Answer:
getByRole() identifies an element by its semantic role
and optionally its accessible name.

getByText() identifies an element using its visible text.

Q6. What is getByLabel()?

Answer:
It locates form controls using their associated label text.

Q7. What is getByTestId()?

Answer:
It locates an element using a dedicated test ID attribute,
which is data-testid by default.

Q8. Which locator is recommended in Playwright?

Answer:
Prefer user-facing locators such as getByRole(),
getByLabel(), and getByPlaceholder() when they are suitable.
Use test IDs when a stable test-specific locator is needed.
*/


// ============================================================
// QUICK REVISION
// ============================================================

/*
1. getByRole()       -> Role and accessible name
2. getByLabel()      -> Associated label
3. getByPlaceholder()-> Placeholder text
4. getByText()       -> Visible text
5. getByAltText()    -> Alternative text
6. getByTitle()      -> Title attribute
7. getByTestId()     -> Test ID attribute

ARIA = Accessible Rich Internet Applications.

Role = What type of element?

Accessible Name = Which element?
*/