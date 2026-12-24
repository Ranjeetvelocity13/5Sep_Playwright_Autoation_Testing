import { test, expect } from "@playwright/test";


// ======================================================
// 1. HANDLE DOUBLE CLICK
// ======================================================

test("Handle Double Click", async ({ page }) => {

    // Open the application
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    // Locate the Double Click button
    const button = page.locator('//button[@ondblclick="myFunction()"]');

    // Verify button is visible
    await expect(button).toBeVisible();

    // Register dialog event before performing double click
    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());
        console.log("Dialog Message:", dialog.message());

        await dialog.accept();
    });

    // Perform double-click operation
    await button.dblclick();

    console.log("Double click performed successfully");

});


// ======================================================
// 2. HANDLE MOUSE HOVER
// ======================================================

test("Mouse Hover", async ({ page }) => {

    // Open the application
    await page.goto("https://www.amazon.in/");

    // Locate the Account & Lists menu
    const menu = page.locator('#nav-link-accountList-nav-line-1');

    // Perform mouse hover
    await menu.hover();

    // Click Your Orders option
    await page.locator('#nav_prefetch_yourorders').click();

    // Enter email address
    await page.locator('#ap_email_login').fill("Test@gmail.com");

    // Click Continue button
    await page.locator('#continue-announce').click();

});


// ======================================================
// 3. HANDLE DRAG AND DROP
// ======================================================

test("Drag And Drop", async ({ page }) => {

    // Open the application
    await page.goto("https://www.globalsqa.com/demo-site/draganddrop/");

    // Locate iframe
    const frame = page.frameLocator('//div[@rel-title="Photo Manager"]/p/iframe');

    // Locate source element
    const source = frame.locator('//img[@alt="Planning the ascent"]');

    // Locate target element
    const target = frame.locator('#trash');

    // Perform drag and drop operation
    await source.dragTo(target);

    // Verify image is moved into the trash area
    await expect.soft(target.locator('img')).toHaveCount(1);

    console.log("Drag and drop performed successfully");

});


// ======================================================
// 4. HANDLE SCROLLING
// ======================================================

test("Scroll Down", async ({ page }) => {

    // Open the application
    await page.goto("https://www.w3schools.com/");

    // Locate the target heading
    const text = page.locator("//h2[contains(text(),'Practice with W3Schools')]");

    // Scroll until the element becomes visible
    await text.scrollIntoViewIfNeeded();

    // Click the heading
    await text.click();

    // Get heading text
    const t1 = await text.textContent();

    console.log("Heading Text:", t1);

    // Verify heading is visible
    await expect(text).toBeVisible();

    // Locate another heading
    const text2 = page.locator("//h2[contains(text(),'What do you want to learn?')]");

    // Scroll to the second heading if needed
    await text2.scrollIntoViewIfNeeded();

    // Verify second heading is visible
    await expect(text2).toBeVisible();

});