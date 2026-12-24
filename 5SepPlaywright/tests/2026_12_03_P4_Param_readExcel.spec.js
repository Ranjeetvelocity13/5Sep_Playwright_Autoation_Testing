
import { test, expect } from "@playwright/test";
import * as XLSX from "xlsx";

// Read Excel workbook
const workbook = XLSX.readFile(
    "/Users/ranjeetkendre/Desktop/5_Sep_2026_Playwright_Batch/5SepPlaywright/TestData/testData.xlsx"
);

// Access the required worksheet
const sheet = workbook.Sheets["DiffData"];

// Convert Excel worksheet data into JSON
const testData = XLSX.utils.sheet_to_json(sheet);

// Iterate through each Excel row
for (const data of testData) {

    // Create a separate Playwright test for each row
    test(`Verify Employee - ${data.Name}`, async ({ page }) => {

        console.log("Name:", data.Name);
        console.log("Age:", data.Age);
        console.log("Salary:", data.Salary);
        console.log("Active:", data.Active);

    });
}
