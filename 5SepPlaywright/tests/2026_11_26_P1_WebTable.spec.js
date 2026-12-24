
import { test, expect } from "@playwright/test";

test("Dynamic Web Table", async ({ page }) => {

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    await page.locator("//th[contains(text(),'Company')]").scrollIntoViewIfNeeded();

    // Locate all table rows
    const rowList = page.locator('//table[@id="customers"]/tbody/tr');

    const rowCount = await rowList.count();

    console.log("Total Rows:", rowCount);

    // Count total columns
    const colList = page.locator('//table[@id="customers"]/tbody/tr[1]/th');

    const colCount = await colList.count();

    console.log("Total Columns:", colCount);

    // Retrieve specific cell data (Row 4, Column 3)
    const specificText = await page
        .locator('//table[@id="customers"]/tbody/tr[4]/td[3]')
        .textContent();

    console.log("Specific Cell Data:", specificText);

    // Retrieve all row and column data

    for (let i = 2; i <= rowCount; i++) {

        let rowData = [];

        for (let j = 1; j <= colCount; j++) {

            const data = await page
                .locator(`//table[@id="customers"]/tbody/tr[${i}]/td[${j}]`)
                .innerText();

            rowData.push(data);

            if (data.trim() === "Canada") {
                console.log(`Found Canada at row ${i}, column ${j}`);
            }
        }
        console.log(rowData.join(" | "));
    }
});
