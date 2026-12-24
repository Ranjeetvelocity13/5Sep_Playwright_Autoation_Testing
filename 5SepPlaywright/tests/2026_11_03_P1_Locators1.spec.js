import { test, expect } from "@playwright/test";

// ======================================================
// PLAYWRIGHT BUILT-IN LOCATORS - getByRole()
// ======================================================

/*
getByRole() is a Playwright built-in locator used to
identify web elements based on their ARIA role and
accessible name.

Syntax:

page.getByRole("role", { name: "Accessible Name" });

Examples:

page.getByRole("textbox", { name: "Username" });
page.getByRole("button", { name: "Login" });
page.getByRole("link", { name: "PIM" });

Important:
1. Role represents the type of element.
2. Name represents the accessible name of the element.
3. getByRole() does not require CSS or XPath.
4. Playwright recommends getByRole() because it
   closely matches how users and assistive technologies
   understand the page.
*/


// ======================================================
// Example 1 - getByRole() with Textbox
// ======================================================

test("Built-in Locators - Textbox using getByRole()", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Register.html");

    // Locate First Name textbox and enter value
    await page.getByRole("textbox", { name: "First Name" }).fill("Rohit");

    // Locate Last Name textbox and enter value
    await page.getByRole("textbox", { name: "Last Name" }).fill("Sharma");

});


// ======================================================
// Example 2 - getByRole() with Multiple Elements
// ======================================================

test.only("Built-in Locators - getByRole()", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // 1. Textbox
    await page.getByRole("textbox", { name: "Username" }).fill("Admin");

    // 2. Password textbox
    await page.getByRole("textbox", { name: "Password" }).fill("admin123");

    // 3. Button
    await page.getByRole("button", { name: "Login" }).click();

    // 4. Validate Dashboard heading
    await expect(
        page.getByRole("heading", { name: "Dashboard" })
    ).toBeVisible();

    // 5. Link
    await page.getByRole("link", { name: "PIM" }).click();

    // 6. Validate PIM heading
    await expect(
        page.getByRole("heading", { name: "PIM" })
    ).toBeVisible();

});


// ======================================================
// Example 3 - getByRole() with Checkbox
// ======================================================

/*
Syntax:

page.getByRole("checkbox", { name: "Checkbox Name" });

Example:

await page.getByRole("checkbox", { name: "Remember Me" }).check();

Useful methods:

check()   - Selects the checkbox.
uncheck() - Deselects the checkbox.
isChecked() - Checks whether the checkbox is selected.
*/

test("getByRole() - Checkbox", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    // Select first checkbox
    await page.getByRole("checkbox").first().check();

    // Verify first checkbox is selected
    await expect(page.getByRole("checkbox").first()).toBeChecked();

    // Deselect second checkbox
    await page.getByRole("checkbox").last().uncheck();

    // Verify second checkbox is not selected
    await expect(page.getByRole("checkbox").last()).not.toBeChecked();

});


// ======================================================
// Example 4 - getByRole() with Radio Button
// ======================================================

/*
Syntax:

page.getByRole("radio", { name: "Radio Button Name" });

Useful methods:

check()       - Selects a radio button.
isChecked()   - Checks whether it is selected.
toBeChecked() - Assertion to verify selection.

Note:
Radio buttons belonging to the same group generally
allow only one option to be selected.
*/

test("getByRole() - Radio Button", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Register.html");

    // Select Male radio button
    await page.getByRole("radio", { name: "Male" }).check();

    // Verify Male radio button is selected
    await expect(
        page.getByRole("radio", { name: "Male" })
    ).toBeChecked();

});


// ======================================================
// Example 5 - getByRole() with Different ARIA Roles
// ======================================================

/*
Common roles used in Playwright:

Element / HTML                    ARIA Role

<button>                          button
<input type="text">               textbox
<input type="password">           textbox
<input type="checkbox">           checkbox
<input type="radio">              radio
<a href="...">                    link
<select>                          combobox
<textarea>                        textbox
<h1>, <h2>, <h3>                  heading
<img alt="Logo">                  img
<table>                           table
<tr>                              row
<th>                              columnheader
<td>                              cell

Important:
The role depends on the element's HTML semantics and
ARIA attributes. Not every HTML element automatically
has the same role in every situation.
*/


// ======================================================
// Example 6 - getByRole() with Exact Matching
// ======================================================

/*
By default, Playwright performs case-insensitive,
partial matching for accessible names.

Use exact: true when you need an exact match.

Syntax:

page.getByRole("button", {
    name: "Login",
    exact: true
});
*/

test("getByRole() - Exact Matching", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByRole("textbox", { name: "Username" }).fill("Admin");

    await page.getByRole("textbox", { name: "Password" }).fill("admin123");

    await page.getByRole("button", {
        name: "Login",
        exact: true
    }).click();

    await expect(
        page.getByRole("heading", { name: "Dashboard", exact: true })
    ).toBeVisible();

});


// ======================================================
// IMPORTANT POINTS FOR STUDENTS
// ======================================================

/*
1. getByRole() identifies elements using their role
   and accessible name.

2. textbox is used for text inputs and password inputs.

3. button is used for buttons.

4. link is used for anchor elements.

5. checkbox is used for checkboxes.

6. radio is used for radio buttons.

7. heading is used for heading elements.

8. Use check() and uncheck() for checkboxes and radio
   buttons. Use toBeChecked() for assertions.

9. Use exact: true when exact accessible-name matching
   is required.

10. Prefer getByRole() over XPath or CSS when the
    element has a reliable accessible role and name.

11. Avoid using test.only() in the final test suite.
    It runs only the selected test and skips other tests.

12. Avoid unnecessary waitForTimeout().
    Playwright actions and web-first assertions provide
    automatic waiting in most cases.
*/


// ======================================================
// INTERVIEW QUESTIONS
// ======================================================

/*
Q1. What is getByRole() in Playwright?

Answer:
getByRole() is a built-in locator that identifies
elements based on their ARIA role and accessible name.

Q2. What is the difference between role and name?

Answer:
Role identifies the type of element, while name
identifies the element through its accessible name.

Q3. Which role is used for a text input?

Answer:
textbox.

Q4. Which role is used for a hyperlink?

Answer:
link.

Q5. Which role is used for a checkbox?

Answer:
checkbox.

Q6. Which role is used for a radio button?

Answer:
radio.

Q7. How do you select a checkbox?

Answer:
await page.getByRole("checkbox", { name: "Accept Terms" }).check();

Q8. How do you verify that a checkbox is selected?

Answer:
await expect(
    page.getByRole("checkbox", { name: "Accept Terms" })
).toBeChecked();

Q9. What is exact: true?

Answer:
It enables exact accessible-name matching instead of
partial matching.

Q10. What is the difference between check() and click()?

Answer:
check() ensures that a checkbox or radio button is
selected. click() performs a click action and does not
guarantee the final selected state.
*/