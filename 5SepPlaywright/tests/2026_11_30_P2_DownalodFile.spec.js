
import { test, expect } from "@playwright/test";
// test: Used to define and execute test cases.
// expect: Used to perform assertions and validate expected results.

import path from "node:path";
// path: Node.js built-in module for handling file and directory paths.
// path.join(): Joins multiple path segments into a valid file path.

import fs from "node:fs";
// fs: Node.js File System module.
// existsSync(): Checks whether a file or directory exists.
// readFileSync(): Reads a file synchronously and returns its content as a Buffer.

import { PDFParse } from "pdf-parse";
// PDFParse: Class provided by the pdf-parse library.
// Used to extract and process text and other information from PDF documents.

test("Download file handling", async ({ page }) => {
    // Step 1: Navigate to the webpage containing downloadable files.
    await page.goto("https://the-internet.herokuapp.com/download");

    // Step 2: Wait for the download event and click the PDF download link.
    // waitForEvent("download"): Waits for the browser download event.
    // Promise.all(): Runs both asynchronous operations concurrently.
    // IMPORTANT: Do not use await before click() inside Promise.all().
    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.locator("//a[contains(text(),'cover-letter-generic.pdf')]").click()
    ]);

    // Step 3: Get the suggested filename from the downloaded file.
    // suggestedFilename(): Returns the filename suggested by the server.
    const fileName = download.suggestedFilename();
    console.log("Downloaded File:", fileName);

    // Step 4: Create the complete local file path.
    // process.cwd(): Returns the current working directory of the Node.js process.
    // path.join(): Combines the current directory, folder name, and filename.
    // Example: ProjectFolder/downloads/cover-letter-generic.pdf
    const downloadPath = path.join(process.cwd(), "downloads", fileName);

    // Create the downloads folder if it does not exist.
    // recursive: true prevents errors if the folder already exists.
    fs.mkdirSync(path.dirname(downloadPath), { recursive: true });

    // Step 5: Save the downloaded PDF file to the local system.
    // saveAs(): Saves the downloaded file at the specified location.
    await download.saveAs(downloadPath);

    // Step 6: Verify whether the downloaded file exists.
    // existsSync(): Returns true if the file exists, otherwise false.
    // toBeTruthy(): Assertion that checks whether the result is truthy.
    expect(fs.existsSync(downloadPath)).toBeTruthy();
    console.log("PDF Downloaded Successfully");

    // Step 7: Read the PDF file.
    // readFileSync(): Reads the complete PDF file synchronously.
    // The returned value is a Buffer, which contains the PDF's binary data.
    // Buffer: A Node.js object used to handle binary data such as PDFs, images and files.
    const testData = fs.readFileSync(downloadPath);

    // Step 8: Create a PDFParse object.
    // new PDFParse(): Creates an instance of the PDFParse class.
    // data: Passes the PDF Buffer to the parser.
    const parser = new PDFParse({
        data: testData
    });

    // Step 9: Extract text and information from the PDF.
    // getText(): Extracts text content and page information from the PDF.
    // await: Waits for the asynchronous PDF parsing operation to complete.
    const result = await parser.getText();

    console.log(result);

    // Step 10: Validate the total number of pages.
    // result.total: Contains the total page count in the parsed result.
    expect(result.total).toBe(1);
    console.log("Total PDF Pages Validated");

    // Step 11: Validate expected text inside the PDF.
    // result.text: Contains the extracted text from the PDF.
    // toContain(): Checks whether the extracted text includes the expected string.
    const expectedString = "Dear Hiring Manager";
    expect(result.text).toContain(expectedString);
    console.log("PDF Heading Validated");

    // Step 12: Release PDF parser resources.
    // destroy(): Cleans up parser resources after processing.
    await parser.destroy();

    console.log("PDF Validation Completed");
});
