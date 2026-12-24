import { test, expect } from "@playwright/test";

// ======================================================
// HANDLE RIGHT CLICK (CONTEXT MENU)
// ======================================================

test("Handle Right Click", async ({ page }) => {

    // Open the application
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    // Locate the Right Click button
    const rightClickBtn = page.locator("//span[contains(text(),'right click me')]");

    // Verify the button is visible
    await expect(rightClickBtn).toBeVisible();

    // Perform right-click operation
    await rightClickBtn.click({ button: "right" });

    // Handle JavaScript alert dialog
    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());

        console.log("Dialog Message:", dialog.message());

        await dialog.accept();
    });

    // Click the first option from the context menu
    await page.locator('.context-menu-item').first().click();

});