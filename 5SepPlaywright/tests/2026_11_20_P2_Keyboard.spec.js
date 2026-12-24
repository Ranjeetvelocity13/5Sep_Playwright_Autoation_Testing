import { test, expect } from "@playwright/test";

// ======================================================
// HANDLE KEYBOARD ACTIONS
// ======================================================

test("Keyboard Actions", async ({ page }) => {

    // Open Facebook
    await page.goto("https://www.facebook.com/");

    // Locate email and password fields
    const input1 = page.locator('[name="email"]');
    const input2 = page.locator('[name="pass"]');

    // Enter text into the email field
    await input1.fill("asdfghjk");

    // Detect the operating system
    // Mac      - Meta (Command)
    // Windows  - Control
    // Linux    - Control

    const modifierKey = process.platform === "darwin" ? "Meta" : "Control";

    console.log("Modifier Key:", modifierKey);

    // Select all text
    await input1.press(`${modifierKey}+A`);

    // Copy selected text
    await input1.press(`${modifierKey}+C`);

    // Move focus to the next input field
    await input1.press("Tab");

    // Paste copied text into the password field
    await input2.press(`${modifierKey}+V`);

    // Get values from both input fields
    const emailText = await input1.inputValue();
    const passText = await input2.inputValue();

    // Print input values
    console.log("Email:", emailText);
    console.log("Password:", passText);

    // Verify both input values are identical
    expect(emailText).toBe(passText);

});