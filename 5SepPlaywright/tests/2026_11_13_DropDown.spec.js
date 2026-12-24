import { test, expect } from "@playwright/test";

// ======================================================
// GET ALL OPTIONS FROM STATIC DROPDOWN
// ======================================================

/*
Theory:

1. locator()
   Used to locate all matching dropdown option elements.

2. count()
   Returns the total number of matching elements.

3. nth(index)
   Used to access an element using its index.
   Index starts from 0.

4. textContent()
   Retrieves the text content of an element.
   It returns string or null.

5. trim()
   Removes unnecessary spaces from the beginning
   and end of a string.

6. for loop
   Used to iterate through all dropdown options.

Syntax:

const options = page.locator("//select[@id='country']/option");

const optionsCount = await options.count();

for (let i = 0; i < optionsCount; i++) {
    const optionText = await options.nth(i).textContent();
    console.log(optionText);
}
*/


// ======================================================
// EXAMPLE: PRINT ALL DROPDOWN OPTIONS
// ======================================================

test("Drop Down", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate all options inside the Country dropdown
    const options = page.locator('//select[@id="country"]/option');

    // Get total number of options
    const optionsCount = await options.count(); // 10

    console.log("Total count: " + optionsCount);

    // Iterate through all dropdown options
    for (let i = 0; i < optionsCount; i++) {

        // Get text of each option
        const optionText = await options.nth(i).textContent();

        // Remove unnecessary spaces
        const cleanText = optionText ? optionText.trim() : "";

        // Print option number and text
        console.log(`Option ${i + 1}: ${cleanText}`);

    }

});