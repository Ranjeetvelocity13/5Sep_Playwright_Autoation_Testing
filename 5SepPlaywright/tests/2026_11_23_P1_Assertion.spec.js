
import { test, expect } from "@playwright/test";

// ==========================================
// 1. ASSERTION EXAMPLE
// ==========================================

test("Assertion Example", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");

    // Locate Add Element button
    const addButton = page.locator('//button[@onclick="addElement()"]');

    // Verify button text
    await expect(addButton).toHaveText("Add Element");

    // Locate Delete buttons
    const deleteButton = page.locator(".added-manually");

    // Verify initially no Delete buttons are present
    await expect(deleteButton).toHaveCount(0);

    // Verify Add button is visible and enabled
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();

    // Click Add Element button three times
    await addButton.click();
    await addButton.click();
    await addButton.click();

    // Verify three Delete buttons are created
    await expect(deleteButton).toHaveCount(3);

    // Verify the last Delete button text
    await expect(deleteButton.last()).toHaveText("Delete");

    // Click the first Delete button
    await deleteButton.first().click();

    // Verify two Delete buttons remain
    await expect(deleteButton).toHaveCount(2);

});


// ==========================================
// 2. WEB TABLE HANDLING - HEADER VALIDATION
// ==========================================

test("Web Table Handling", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/tables");

    // Locate the table using ID
    const table = page.locator("#table1");

    // Verify table visibility
    await expect(table).toBeVisible();

    /*
       Web Table Structure:

       table - Main table
       thead  - Table header section
       tbody  - Table body section
       tr     - Table row
       th     - Table header cell
       td     - Table data cell
    */

    // Locate all table headers
    const headers = table.locator("thead th");

    // Validate individual column headers
    await expect(headers.nth(0)).toHaveText("Last Name");
    await expect(headers.nth(1)).toHaveText("First Name");
    await expect(headers.nth(2)).toHaveText("Email");
    await expect(headers.nth(3)).toHaveText("Due");
    await expect(headers.nth(4)).toHaveText("Web Site");
    await expect(headers.nth(5)).toHaveText("Action");

});


// ==========================================
// 3. DATA TABLE COUNT AND CELL VALIDATION
// ==========================================

test("Data Table Count", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/tables");

    // Locate the table using ID
    const table = page.locator("#table1");

    // Verify table visibility
    await expect(table).toBeVisible();

    /*
       Web Table Structure:

       table - Main table
       thead  - Table header section
       tbody  - Table body section
       tr     - Table row
       th     - Table header cell
       td     - Table data cell
    */

    // ==================================
    // COUNT TOTAL TABLE ROWS
    // ==================================

    // Locate all table rows inside tbody
    const rows = table.locator("tbody tr");

    // Count total rows
    const rowCount = await rows.count();

    // Verify that at least one row exists
    expect(rowCount).toBeGreaterThan(0);

    console.log("Total Row Count:", rowCount);


    // ==================================
    // VALIDATE FIRST ROW DATA
    // ==================================

    // Locate the first row
    const firstRow = rows.first();

    // Locate all cells inside the first row
    const cells = firstRow.locator("td");

    // Validate Last Name
    await expect(cells.nth(0)).toHaveText("Smith");

    // Validate First Name
    await expect(cells.nth(1)).toHaveText("John");

    // Validate Email
    await expect(cells.nth(2)).toHaveText("jsmith@gmail.com");

    // Validate Due Amount contains $
    await expect(cells.nth(3)).toContainText("$");

    // Validate Website contains http
    await expect(cells.nth(4)).toContainText("http");

    // Validate Edit and Delete actions
    await expect(cells.nth(5)).toContainText("edit");
    await expect(cells.nth(5)).toContainText("delete");


    // XPath for locating all cells in the first row:
    // //table[@id="table1"]/tbody/tr[1]/td

});
