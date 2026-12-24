import { test, expect } from "@playwright/test";

// 1. Handle JavaScript Confirm Dialog

test("Handle JavaScript Confirm Dialog", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    // Register the dialog event before clicking the button.
    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());
        console.log("Dialog Message:", dialog.message());

        const msg = dialog.message();

        // Validate dialog message.
        expect(msg).toBe("I am a JS Confirm");

        // Dismiss the confirmation dialog.
        await dialog.dismiss();

        // To accept the dialog, use:
        // await dialog.accept();
    });

    await page.locator('//button[@onclick="jsConfirm()"]').click();

    // Validate the result after dismissing the dialog.
    await expect(page.locator("#result"))
        .toHaveText("You clicked: Cancel");
});


// 2. Handle JavaScript Prompt Dialog

test("Handle JavaScript Prompt Dialog", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());
        console.log("Dialog Message:", dialog.message());

        const msg = dialog.message();

        // Validate dialog message.
        expect(msg).toBe("I am a JS prompt");

        // Accept the prompt and enter text.
        await dialog.accept("Automation Testing");
    });

    await page.locator('//button[@onclick="jsPrompt()"]').click();

    // Validate the entered text.
    await expect(page.locator("#result"))
        .toHaveText("You entered: Automation Testing");
});


// 3. BASIC AUTHENTICATION

test("Handle Basic Authentication", async ({ page }) => {

    // Syntax:
    // https://username:password@website-url

    await page.goto(
        "https://admin:admin@the-internet.herokuapp.com/basic_auth"
    );

    // Validate successful authentication.
    await expect(page.locator("p"))
        .toContainText("Congratulations");

    console.log("Basic Authentication completed successfully.");
});


// 4. Handle Browser Permission Popup

test("Handle Permission Popup", async ({ page, context }) => {

    // Grant microphone permission before opening the website.
    await context.grantPermissions(["microphone"]);

    await page.goto("https://now.hdfc.bank.in/");

    console.log("Microphone permission granted.");

});