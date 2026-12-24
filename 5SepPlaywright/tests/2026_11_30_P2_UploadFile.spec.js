
import { test, expect } from "@playwright/test";
// test: Used to define and execute test cases.
// expect: Used to perform assertions and validate expected results.

import path from "node:path";
// path: Node.js built-in module used to handle file and directory paths.
// path.join(): Joins multiple path segments into a valid file path.
// It automatically handles platform-specific path separators.

test("Upload file handling", async ({ page }) => {
    // Step 1: Navigate to the file upload webpage.
    await page.goto("https://the-internet.herokuapp.com/upload");

    // Step 2: Get the complete path of the file to be uploaded.
    // __dirname: Returns the directory path of the current JavaScript file (CommonJS).
    // "../TestData/": Moves one directory level up and accesses the TestData folder.
    // path.join(): Combines the directory paths and filename.
    // The PDF file must exist at the specified location.
    const filePath = path.join(__dirname, "../TestData/cover-letter-generic.pdf");

    // process.cwd(): Returns the current working directory from which Node.js runs.
    // Useful for understanding the project execution location.
    console.log("Current Working Directory:", process.cwd());

    // Step 3: Upload the file.
    // setInputFiles(): Directly sets the file to an HTML input element.
    // '#file-upload': CSS locator for the file input element.
    // This method does not require manually opening the file chooser dialog.
    await page.locator("#file-upload").setInputFiles(filePath);

    // Step 4: Click the Upload button to submit the selected file.
    await page.locator("#file-submit").click();

    // Step 5: Validate successful file upload.
    // h3: Locator for the heading displayed after successful upload.
    // toHaveText(): Automatically waits and verifies the expected text.
    // Playwright retries the assertion until it passes or the timeout is reached.
    await expect(page.locator("h3")).toHaveText("File Uploaded!");

    console.log("File Uploaded Successfully");
});
