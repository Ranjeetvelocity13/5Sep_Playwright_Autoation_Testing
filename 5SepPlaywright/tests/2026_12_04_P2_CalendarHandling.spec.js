
import { test, expect } from "@playwright/test";

test("Select Date from Date Picker", async ({ page }) => {

    // Navigate to the application
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate the date picker and enter the required date
    // fill() directly enters the date into the input field
    await page.locator("#datepicker").fill("12/15/2026");

    // Read the selected date from the input field
    // inputValue() returns the current value of an input element
    const selectedDate = await page.locator("#datepicker").inputValue();

    // Print the selected date in the console
    console.log("Selected Date:", selectedDate);

    // Verify that the expected date is entered successfully
    // toHaveValue() checks the current value of the input field
    await expect(page.locator("#datepicker")).toHaveValue("12/15/2026");

});
