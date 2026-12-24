
import { test, expect } from "@playwright/test";

test("Broken Links", async ({ page }) => {

    console.log("Test started");

    // Step 1: Navigate to the Facebook application
    await page.goto("https://www.facebook.com/");

    // Step 2: Locate all anchor (a) tags on the page
    const linkLocators = page.locator("a");

    // Step 3: Count the total number of links
    const totalLinks = await linkLocators.count();

    console.log(`Total Links Found: ${totalLinks}`);

    // Step 4: Initialize counters
    let brokenLinks = 0;
    let validLinks = 0;
    let skippedLinks = 0;

    // Step 5: Iterate through all links
    for (let i = 0; i < totalLinks; i++) {

        // Get the href attribute of the current link
        const url = await linkLocators.nth(i).getAttribute("href");

        // Get the visible text of the current link
        const text = await linkLocators.nth(i).textContent();

        // Remove leading and trailing spaces
        const linkText = text ? text.trim() : "No Text";

        // Step 6: Skip empty, JavaScript, and anchor-only links
        if (
            !url ||
            url.startsWith("javascript:") ||
            url.startsWith("#") ||
            url.startsWith("mailto:") ||
            url.startsWith("tel:")
        ) {
            console.log(`Skipped Link: ${url} | Text: ${linkText}`);
            skippedLinks++;
            continue;
        }

        try {

            // Step 7: Convert relative URLs into absolute URLs
            const fullURL = new URL(url, page.url());

            // Step 8: Send an HTTP GET request to check the link
            const response = await fetch(fullURL);

            // Step 9: Get the HTTP response status code
            const statusCode = response.status;

            // Step 10: Validate the response status code
            if (statusCode >= 400) {

                console.log(
                    `${statusCode}: Broken Link --> ${fullURL} | ${linkText}`
                );

                brokenLinks++;
            }
            else {

                console.log(
                    `${statusCode}: Valid Link --> ${fullURL} | ${linkText}`
                );

                validLinks++;
            }
        }
        catch (error) {

            // Handle network errors or invalid URLs
            console.log(
                `Unable to access: ${url} | ${linkText} | ${error.message}`
            );

            brokenLinks++;
        }
    }

    // Step 11: Display the final broken link report
    console.log("========== Links Report ==========");

    console.log(`Total Links Found: ${totalLinks}`);
    console.log(`Valid Links: ${validLinks}`);
    console.log(`Broken Links: ${brokenLinks}`);
    console.log(`Skipped Links: ${skippedLinks}`);

});

/*
. Interview-ready answer (simple English)
"I handle broken links in Playwright by extracting all anchor tags from a webpage and checking their href attributes.

First, I count all the links available on the page. Then I iterate through each link and retrieve its URL.

I skip empty links, JavaScript links, and other non-HTTP links.

For valid URLs, I convert relative URLs into absolute URLs using JavaScript's URL class.

Then I send an HTTP GET request using fetch() and validate the response status code.
- If the status code is below 400, I consider the link accessible.
- If the status code is 400 or above, I flag it for investigation as a potentially broken link.
- If a network error occurs, I handle it using try-catch.
Finally, I generate a report containing the total links, valid links, broken links, and skipped links."
*/

/*
Q1. Why do you use fetch() instead of clicking every link?

Because clicking every link would navigate away from the current page. Using fetch() allows us to check the HTTP response without navigating the browser away from the current page.

Q2. What is a broken link?

A broken link is a hyperlink that does not lead to the intended accessible resource. It may return errors such as 404 or 500, although some other errors, such as 403, need further investigation.

Q3. What is the difference between 400 and 404?
- 400 – Bad Request.
- 404 – Requested resource not found.

Q4. How do you handle exceptions?

I use try-catch to handle network failures, invalid URLs, and other request errors so that the execution can continue with the remaining links.

Q5. What is the difference between relative and absolute URLs?
- Relative URL: /login
- Absolute URL: https://example.com/login
I use JavaScript's new URL() to convert a relative URL into an absolute URL.
*/