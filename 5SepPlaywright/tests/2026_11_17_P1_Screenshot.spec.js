
import { test, expect } from "@playwright/test";

// ======================================================
// PLAYWRIGHT SCREENSHOT HANDLING
// ======================================================

/*
THEORY:

Playwright provides the screenshot() method to capture
screenshots of webpages and individual elements.

Types of screenshots:

1. Page Screenshot
   Captures the currently visible page viewport.

2. Full Page Screenshot
   Captures the entire scrollable webpage.

3. Element Screenshot
   Captures only a specific web element.

4. Random Name Screenshot
   Generates a unique screenshot filename using Date.

IMPORTANT POINTS:

1. screenshot() - Captures a screenshot.
2. path - Specifies the screenshot folder and filename.
3. fullPage: true - Captures the complete scrollable page.
4. locator.screenshot() - Captures a specific element.
5. Date() - Returns the current date and time.
6. toISOString() - Converts date into ISO format.
7. The screenshot folder must exist before execution.

Note:
The fullPage option is supported for page screenshots,
not element screenshots.
*/


// ======================================================
// 1. PAGE SCREENSHOT
// ======================================================

test("Page Screenshot", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Capture currently visible page
    await page.screenshot({
        path: "Screenshots/Test123.png"
    });

});


// ======================================================
// 2. FULL PAGE SCREENSHOT
// ======================================================

test("Full Page Screenshot", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Capture entire scrollable webpage
    await page.screenshot({
        path: "Screenshots/Test1234.png",
        fullPage: true
    });

});


// ======================================================
// 3. ELEMENT SCREENSHOT
// ======================================================

test("Element Screenshot", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Locate a specific element
    const image = page.locator("h2");

    await expect(image).toBeVisible();

    // Capture only the selected element
    await image.screenshot({
        path: "Screenshots/Test12345.png"
    });

});


// ======================================================
// 4. RANDOM NAME SCREENSHOT
// ======================================================

test("Random Name Screenshot", async ({ page }) => {

    await page.goto("https://www.facebook.com/");

    // Get current date and time
    const date = new Date();

    // Generate unique screenshot filename
    const screenshotName =
        `Screenshots/Test_${date.toISOString().replace(/[:.]/g, "-")}.png`;

    // Capture full-page screenshot
    await page.screenshot({
        path: screenshotName,
        fullPage: true
    });

    console.log("Screenshot saved:", screenshotName);

});


/*
// ======================================================
// INTERVIEW QUESTIONS - PLAYWRIGHT SCREENSHOTS
// ======================================================

/*
Q1. How do you capture a screenshot in Playwright?

Answer:
Using the screenshot() method.

Example:
await page.screenshot({ path: "Screenshots/home.png" });


Q2. What is the difference between a page screenshot
    and a full-page screenshot?

Answer:
A page screenshot captures the current viewport,
whereas a full-page screenshot captures the entire
scrollable webpage.

Example:
await page.screenshot({
    path: "Screenshots/fullpage.png",
    fullPage: true
});


Q3. How do you capture a screenshot of a specific element?

Answer:
Using locator.screenshot().

Example:
await page.locator("h2").screenshot({
    path: "Screenshots/heading.png"
});


Q4. What is the use of the path property?

Answer:
It specifies the location and filename where the
screenshot will be saved.


Q5. Can we capture a screenshot without specifying
    the path?

Answer:
Yes. Playwright returns the screenshot as a Buffer
when the path option is omitted.


Q6. How do you generate a unique screenshot filename?

Answer:
Using the JavaScript Date object.

Example:
const date = new Date();

const screenshotName =
    `Screenshots/Test_${date.getTime()}.png`;

await page.screenshot({ path: screenshotName });


Q7. What is the use of fullPage: true?

Answer:
It captures the entire scrollable webpage instead
of only the currently visible viewport.


Q8. Can we use fullPage: true with locator.screenshot()?

Answer:
No. The fullPage option is supported by page.screenshot(),
not locator.screenshot().


Q9. What happens if the screenshot folder does not exist?

Answer:
Playwright does not automatically create missing
parent directories. Create the folder before execution.


Q10. What is the difference between screenshot()
     and locator.screenshot()?

Answer:
page.screenshot() captures the webpage, whereas
locator.screenshot() captures only a specific element.


Q11. Can we take screenshots in the middle of a test?

Answer:
Yes. We can capture screenshots at any point during
test execution.


Q12. How do you capture a screenshot after a failed test?

Answer:
We can configure screenshot capture in the
Playwright configuration file using:

use: {
    screenshot: "only-on-failure"
}

This automatically captures screenshots when tests fail.
*/
