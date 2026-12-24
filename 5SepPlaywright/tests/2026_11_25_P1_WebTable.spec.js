
import { test, expect } from "@playwright/test";

test("Static Web Table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("//h2[contains(text(),'Static Web Table')]").scrollIntoViewIfNeeded();

    // Locate all table rows
    const tableRow = page.locator('//table[@name="BookTable"]//tr');

    const rowCount = await tableRow.count();

    console.log("Total Rows:", rowCount);

    // Locate all table columns (headers)
    const columns = page.locator('//table[@name="BookTable"]//th');

    const columnCount = await columns.count();

    console.log("Total Columns:", columnCount);

    // =================================
    // Print All Book Names
    // =================================

    const books = page.locator('//table[@name="BookTable"]//td[1]');

    const bookCount = await books.count();

    console.log("Total Books:", bookCount);

    for (let i = 0; i < bookCount; i++) {

        const bookNames = await books.nth(i).textContent();

        console.log(`${i + 1} - ${bookNames ? bookNames.trim() : ""}`);
    }

    console.log("-------------------------");

    // =================================
    // Find Book Name and Print Its Price
    // =================================

    // Start from row 2 because row 1 contains table headers.

    for (let i = 2; i <= rowCount; i++) {

        const bookName = await page
            .locator(`//table[@name="BookTable"]//tr[${i}]//td[1]`)
            .textContent();

        if (bookName?.trim() === "Master In Java") {

            const price = await page
                .locator(`//table[@name="BookTable"]//tr[${i}]//td[4]`)
                .textContent();

            console.log("Book Name:", bookName.trim());
            console.log("Price:", price?.trim());

            break;
        }
    }

    console.log("-------------------------");

    // =================================
    // Find Books Written By Mukesh
    // =================================

    for (let i = 2; i <= rowCount; i++) {

        const author = await page
            .locator(`//table[@name="BookTable"]//tr[${i}]//td[2]`)
            .textContent();

        if (author?.trim() === "Mukesh") {

            const bookName = await page
                .locator(`//table[@name="BookTable"]//tr[${i}]//td[1]`)
                .textContent();

            console.log("Author:", author.trim());
            console.log("Book Name:", bookName?.trim());

            console.log("-----------------");
        }
    }

});
