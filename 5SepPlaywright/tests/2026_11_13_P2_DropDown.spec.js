import { test, expect } from "@playwright/test";

// ======================================================
// HANDLING MULTIPLE STATIC DROPDOWNS
// ======================================================

/*
Theory:

In some applications, we need to select a date of birth
using three different dropdowns:

1. Year
2. Month
3. Day

We can handle all three dropdowns using Playwright's
selectOption() method.

Important Methods:

1. allTextContents()
   Returns the text content of all matching elements
   as an array of strings.

2. length
   Returns the total number of elements in an array.

3. selectOption()
   Selects an option from a static dropdown.

4. inputValue()
   Returns the currently selected value of a dropdown.

5. toHaveValue()
   Verifies the selected dropdown value.

6. if-else
   Used to check a condition and execute the appropriate
   block of code.

7. scrollIntoViewIfNeeded()
   Scrolls an element into view if required.

Note:
- selectOption("2014") selects using the option value.
- selectOption({ label: "April" }) selects using visible text.
- Dropdown values may differ from their visible labels.
*/


// ======================================================
// EXAMPLE: YEAR, MONTH AND DAY DROPDOWN
// ======================================================

test("Handle Multiple Static Dropdowns", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Register.html");

    console.log("Application Open");

    // Locate dropdowns
    const yearDropDown = page.locator("#yearbox");
    const monthDropDown = page.getByPlaceholder("Month");
    const dayDropDown = page.locator("#daybox");

    // Scroll dropdown into view
    await dayDropDown.scrollIntoViewIfNeeded();

    // Verify all dropdowns are visible
    await expect(yearDropDown).toBeVisible();
    await expect(monthDropDown).toBeVisible();
    await expect(dayDropDown).toBeVisible();


    // ==================================================
    // PRINT AVAILABLE YEAR OPTIONS
    // ==================================================

    const yearOptions = await yearDropDown.locator("option").allTextContents();

    console.log("Available Years:", yearOptions);
    console.log("Total Years:", yearOptions.length);
    console.log("--".repeat(20));


    // ==================================================
    // PRINT AVAILABLE MONTH OPTIONS
    // ==================================================

    const monthOptions = await monthDropDown.locator("option").allTextContents();

    console.log("Available Months:", monthOptions);
    console.log("Total Months:", monthOptions.length);
    console.log("--".repeat(20));


    // ==================================================
    // PRINT AVAILABLE DAY OPTIONS
    // ==================================================

    const dayOptions = await dayDropDown.locator("option").allTextContents();

    console.log("Available Days:", dayOptions);
    console.log("Total Days:", dayOptions.length);
    console.log("--".repeat(20));


    // ==================================================
    // SELECT DATE OF BIRTH
    // ==================================================

    console.log("Selecting Date: 2014 / April / 26");

    // Select Year by Value
    await yearDropDown.selectOption("2014");

    // Select Month by Label
    await monthDropDown.selectOption({ label: "April" });

    // Select Day by Value
    await dayDropDown.selectOption("26");


    // ==================================================
    // GET SELECTED VALUES
    // ==================================================

    const selectedYear = await yearDropDown.inputValue();
    const selectedMonth = await monthDropDown.inputValue();
    const selectedDay = await dayDropDown.inputValue();

    console.log("Selected Year:", selectedYear);
    console.log("Selected Month:", selectedMonth);
    console.log("Selected Day:", selectedDay);


    // ==================================================
    // VALIDATE SELECTED YEAR USING IF-ELSE
    // ==================================================

    if (selectedYear === "2014") {

        console.log("Selected year is correct");

    } else {

        console.log("Selected year is incorrect");

    }


    // ==================================================
    // VALIDATE ALL DROPDOWN VALUES USING ASSERTIONS
    // ==================================================

    await expect(yearDropDown).toHaveValue("2014");

    await expect(monthDropDown).toHaveValue("April");

    await expect(dayDropDown).toHaveValue("26");

});