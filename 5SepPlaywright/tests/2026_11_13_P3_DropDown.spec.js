import { test, expect } from "@playwright/test";

// ======================================================
// MULTIPLE SELECTION IN STATIC DROPDOWN
// ======================================================

/*
Theory:

Some HTML dropdowns allow users to select multiple
options at the same time.

To handle multiple selections in Playwright, we use
selectOption() and pass an array of option values.

HTML Example:

<select id="colors" multiple>
    <option value="red">Red</option>
    <option value="green">Green</option>
    <option value="white">White</option>
    <option value="yellow">Yellow</option>
</select>

Syntax:

await locator.selectOption(["red", "green", "white"]);

Important:
1. The dropdown must support multiple selection.
2. Pass an array of option values.
3. Values are case-sensitive.
4. Use toHaveValues() to validate multiple selected values.
5. Use inputValue() only when retrieving a single selected value.
*/


// ======================================================
// EXAMPLE: SELECT MULTIPLE COLORS
// ======================================================

test("Handle Multiple Selection Dropdown", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const colorsDropDown = page.locator("#colors");

    await colorsDropDown.scrollIntoViewIfNeeded();

    // Multiple colors to select
    let colors = ["red", "green", "white", "yellow"];

    // Select multiple options
    await colorsDropDown.selectOption(colors);

    // Verify selected options
    await expect(colorsDropDown).toHaveValues(colors);

    await page.waitForTimeout(5000);

});