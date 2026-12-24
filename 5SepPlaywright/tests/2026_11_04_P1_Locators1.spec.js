import { test, expect } from "@playwright/test";

// ======================================================
// STATIC DROPDOWN HANDLING IN PLAYWRIGHT
// ======================================================

/*
What is a Static Dropdown?

A static dropdown is an HTML dropdown created using
the <select> and <option> tags.

Example HTML:

<select id="country">
    <option value="india">India</option>
    <option value="japan">Japan</option>
    <option value="canada">Canada</option>
</select>

In Playwright, we use the selectOption() method to
handle static dropdowns.

There are three ways to select an option:

1. Select by Value
2. Select by Label
3. Select by Index

------------------------------------------------------

1. SELECT BY VALUE

Syntax:
locator.selectOption("value");

Example:
await countryDropDown.selectOption("japan");

Here:
- japan is the value attribute of the option.
- Value is taken from the HTML value attribute.

------------------------------------------------------

2. SELECT BY LABEL

Syntax:
locator.selectOption({ label: "Visible Text" });

Example:
await countryDropDown.selectOption({ label: "Canada" });

Here:
- Canada is the visible text displayed in the dropdown.
- Label refers to the option's visible text.

------------------------------------------------------

3. SELECT BY INDEX

Syntax:
locator.selectOption({ index: number });

Example:
await countryDropDown.selectOption({ index: 4 });

Important:
- Index starts from 0.
- First option index = 0.
- Second option index = 1.
- Third option index = 2.

------------------------------------------------------

IMPORTANT METHODS:

selectOption() - Selects an option from a static dropdown.

toHaveValue() - Verifies the selected option value.

scrollIntoViewIfNeeded() - Scrolls the element into
view if it is not currently visible.

toBeVisible() - Verifies that the dropdown is visible.

------------------------------------------------------

NOTE:

selectOption() works with native HTML <select> elements.

It does not directly work with custom dropdowns created
using <div>, <li>, or other HTML elements.

For custom dropdowns, we generally use click() and
other locator methods to select an option.
*/


// Static Dropdown Handling

test("Handle static dropdown @Smoke", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const countryDropDown = page.locator("#country");

    await countryDropDown.scrollIntoViewIfNeeded();

    await expect(countryDropDown).toBeVisible();

    // Select by Value
    await countryDropDown.selectOption("japan");

    console.log("Selected by Value: Japan");

    await expect(countryDropDown).toHaveValue("japan");

    // Select by Label
    // Syntax: locator.selectOption({ label: "Visible Text" })

    await countryDropDown.selectOption({ label: "Canada" });

    await expect(countryDropDown).toHaveValue("canada");

    // Select by Index
    // Index starts from 0

    await countryDropDown.selectOption({ index: 4 });

});