
import { test, expect } from "@playwright/test";
// test: Used to define and execute test cases.
// expect: Used to perform assertions and validate expected results.
// Note: expect is imported but not used in this particular test case.

import path from "node:path";
// path: Node.js built-in module used to handle file and directory paths.
// path.join(): Joins multiple path segments and creates a platform-independent path.
// Example: path.join("MyDownloadedFile", "sample.pdf")

import fs from "node:fs";
// fs: Node.js built-in File System module.
// Used to create, read, write, and delete files and directories.
// mkdirSync(): Creates a directory synchronously.

test("Download File", async ({ page }) => {
    // Step 1: Navigate to the download webpage.
    await page.goto("https://the-internet.herokuapp.com/download");

    // Step 2: Wait for the download event and click the download link.
    // waitForEvent("download"): Waits for the browser download event.
    // click(): Clicks the link that triggers the file download.
    // Promise.all(): Executes both asynchronous operations concurrently.
    // IMPORTANT: Register the download event listener before clicking the link.
    // This prevents missing the download event.

    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.locator("//a[contains(text(),'cover-letter-generic.pdf')]").click()
    ]);

    console.log("Download Started");

    // Step 3: Get the suggested filename.
    // suggestedFilename(): Returns the filename suggested by the server.
    // It does not save the file; it only returns the filename as a string.

    const fileName = download.suggestedFilename();
    console.log("Downloaded File Name:", fileName);

    // Step 4: Create the download directory if it does not already exist.
    // mkdirSync(): Creates the directory synchronously.
    // recursive: true prevents an error if the directory already exists
    // and allows creation of missing parent directories.

    fs.mkdirSync("MyDownloadedFile", { recursive: true });

    // Step 5: Save the downloaded file in the specified directory.
    // path.join(): Creates the complete destination path.
    // saveAs(): Saves the downloaded file at the given location.
    // The file is physically saved after this operation completes.

    await download.saveAs(path.join("MyDownloadedFile", fileName));

    console.log("File Downloaded Successfully");
});
