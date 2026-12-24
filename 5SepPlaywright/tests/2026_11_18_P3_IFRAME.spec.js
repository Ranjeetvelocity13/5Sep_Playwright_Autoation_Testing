// What is an IFRAME?

// iframe stands for Inline Frame.

// An iframe is an HTML element that allows us to display
// one webpage inside another webpage.

// An iframe is like a small browser window embedded inside a webpage.

// Examples:
// 1. Google Maps
// 2. YouTube videos
// 3. Embedded documents

import { test, expect } from "@playwright/test";

test("Handle Iframe", async ({ page }) => {

    // Open the application
    await page.goto("https://demo.automationtesting.in/Frames.html");

    // Locate the iframe using frameLocator()
    const frame = page.frameLocator("#singleframe");

    // Locate the text box inside the iframe and enter text
    await frame.locator('//input[@type="text"]').fill("Automation");

    // Verify the entered text
    await expect(frame.locator('//input[@type="text"]'))
        .toHaveValue("Automation");

});