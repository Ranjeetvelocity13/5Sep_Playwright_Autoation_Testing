import { test, expect } from "@playwright/test";


// ======================================================
// 1. HANDLE SINGLE IFRAME
// ======================================================

test("Handle Iframe", async ({ page }) => {

    // Open the application
    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_myfirst");

    // Locate iframe
    const frame = page.frameLocator('#iframeResult');

    // Click button inside iframe
    await frame.locator("//button[contains(text(),'Click me to display Date and Time.')]").click();

    // Verify element inside iframe is visible
    await expect(frame.locator('#demo')).toBeVisible();

    // Verify the paragraph contains some text
    await expect(frame.locator('#demo')).not.toBeEmpty();

    // Click Tryit Home button outside iframe
    await page.locator('#tryhome').click();

});


// ======================================================
// 2. HANDLE MULTIPLE IFRAMES
// ======================================================

test("Handle Multiple Iframes", async ({ page }) => {

    // Open the application
    await page.goto("https://demoqa.com/frames");

    // Locate first iframe
    const frame1 = page.frameLocator('#frame1');

    // Get text from first iframe
    const text1 = await frame1.locator("#sampleHeading").textContent();

    console.log("Frame 1:", text1);

    // Validate first iframe text
    await expect(frame1.locator("#sampleHeading")).toHaveText('This is a sample page');


    // Locate second iframe
    const frame2 = page.frameLocator('#frame2');

    // Get text from second iframe
    const text2 = await frame2.locator("#sampleHeading").textContent();

    console.log("Frame 2:", text2);

    // Validate second iframe text
    await expect(frame2.locator("#sampleHeading")).toHaveText('This is a sample page');

});


// ======================================================
// 3. GET ALL FRAMES USING page.frames()
// ======================================================

test("Get All Frames", async ({ page }) => {

    // Open application containing nested frames
    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    // Get all frames available on the page
    const frames = page.frames();

    // Print total number of frames
    console.log("Total Frames:", frames.length);

    // Iterate through all frames
    for (const frame of frames) {

        console.log("Frame Name:", frame.name());

        console.log("Frame URL:", frame.url());

        console.log("--".repeat(20));
    }

});


// ======================================================
// 4. HANDLE NESTED IFRAMES
// ======================================================

test.only("Nested Frame", async ({ page }) => {

    // Open the application
    await page.goto("https://demo.automationtesting.in/Frames.html");

    // Click Iframe with an Iframe tab
    await page.locator("//a[contains(text(),'Iframe with in an Iframe')]").click();

    // Locate parent iframe
    const parentFrame = page.frameLocator('//div[@id="Multiple"]/iframe');

    // Locate child iframe inside parent iframe
    const childFrame = parentFrame.frameLocator('iframe');

    // Get text from child iframe
    const text = await childFrame.locator("//h5[contains(text(),'iFrame Demo')]").textContent();

    console.log("Child Frame Text:", text);

    // Get text from parent iframe
    const text1 = await parentFrame.locator("//h5[contains(text(),'Nested iFrames')]").textContent();

    console.log("Parent Frame Text:", text1);

    // Click Home tab
    await page.locator("//a[contains(text(),'Home')]").click();

    // Note:
    // After clicking Home, the nested iframe section is removed.
    // Therefore, do not access parentFrame again here.

});