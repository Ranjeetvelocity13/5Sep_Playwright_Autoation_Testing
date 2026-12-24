
/*
ADVANCED XPATH IN PLAYWRIGHT

1. AND Operator:
   Used when ALL specified conditions must be TRUE.

   Syntax:
   //tagName[@attribute='value' and @attribute='value']

   Truth Table:
   TRUE  AND TRUE  = TRUE
   FALSE AND TRUE  = FALSE
   TRUE  AND FALSE = FALSE
   FALSE AND FALSE = FALSE


2. OR Operator:
   Used when AT LEAST ONE specified condition must be TRUE.

   Syntax:
   //tagName[@attribute='value' or @attribute='value']

   Truth Table:
   TRUE  OR TRUE  = TRUE
   FALSE OR TRUE  = TRUE
   TRUE  OR FALSE = TRUE
   FALSE OR FALSE = FALSE
*/

import { test, expect } from "@playwright/test";

const BASE_URL = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

// ============================================================
// TC-001 - VERIFY LOGIN PAGE LOADS SUCCESSFULLY
// ============================================================

test("TC-001 - Verify login page loads successfully", async ({ page }) => {

    // Navigate to OrangeHRM login page
    await page.goto(BASE_URL);

    // Verify that the login page is displayed
    await expect(page).toHaveURL(/auth\/login/);

    // AND Operator:
    // Both conditions must match to identify the username field.
    await page.locator('//input[@name="username" and @placeholder="Username"]').fill("Admin");

    /*
    Practice XPath examples using AND:

    //input[@name="username1" and @placeholder="Username"]
    //input[@name="username" and @placeholder="Username1"]
    //input[@name="username1" and @placeholder="Username1"]

    Only the XPath where BOTH conditions match will locate the element.
    */

    // OR Operator:
    // At least one condition must match to identify the password field.
    await page.locator('//input[@type="password" or @name="password"]').fill("admin123");

    /*
    Practice XPath examples using OR:

    //input[@type="password1" or @name="password1"]
    //input[@type="password" or @name="password1"]
    //input[@type="password1" or @name="password"]

    If either condition matches, the element can be located.
    */

    // Verify that the Login button is visible
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

    // Parent Axis:
    // Navigates from the password input to its parent div.
    // parent::div selects the immediate parent div.
    const parentElement = page.locator('//input[@type="password"]/parent::div');

    await expect(parentElement).toBeVisible();

    // Child Axis:
    // Finds the i element inside the specified div.
    const childElement = page.locator('//div[@class="oxd-input-group__label-wrapper"]/child::i');

    // Verify that the matching child element is present
    await expect(childElement).toBeAttached();

});
