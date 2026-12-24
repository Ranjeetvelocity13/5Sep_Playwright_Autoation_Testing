
import { test, expect, devices } from "@playwright/test";

// Step 1: Configure mobile device emulation
test.use({
    ...devices["Pixel 8 Pro"]
});

// Alternative: iPhone 15 Pro Max
// test.use({
//     ...devices["iPhone 15 Pro Max"]
// });

test("Mobile Web Testing", async ({ page }) => {

    // Step 2: Navigate to Amazon India
    await page.goto("https://www.amazon.in/");

    console.log("Amazon website opened in mobile view");

    // Step 3: Verify that the website has loaded
    await expect(page).toHaveURL(/amazon\.in/);

    // Step 4: Verify that the page has a title
    await expect(page).toHaveTitle(/Amazon/);

    // Step 5: Capture a screenshot of the mobile website
    await page.screenshot({
        path: "screenshots/Amazon-Mobile.png",
        fullPage: true
    });

    console.log("Mobile Web Testing completed");

});
