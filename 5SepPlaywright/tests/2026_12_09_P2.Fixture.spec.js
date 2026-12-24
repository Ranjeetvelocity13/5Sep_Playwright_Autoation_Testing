// =========================
// Playwright Custom Fixture
// =========================

// Import `test` and `expect` from the custom fixture file.
//
// This `test` object is created using `base.extend()` in testFixture.js.
// It includes Playwright's built-in fixtures plus the custom `myPage` fixture.
//
// `expect` is imported to keep assertions available in this test file.
import { test, expect } from "../fixtures/testFixture.js";

// Register a test case named "Demo Test".
//
// `async ({ myPage })`:
// - Requests the custom `myPage` fixture from testFixture.js.
// - Playwright runs the fixture setup before entering this test callback.
// - `myPage` contains a prepared Playwright `page` object.
test("Demo Test", async ({ myPage }) => {

    // Locate the Facebook email input using its `name` attribute.
    // Fill the email textbox with the specified value.
    await myPage.locator('[name="email"]').fill("Test#123");

    // Locate the Facebook password input using its `name` attribute.
    // Fill the password textbox with the specified value.
    await myPage.locator('[name="pass"]').fill("Test#123");

    // Wait for 4000 milliseconds (4 seconds).
    // In real tests, prefer an explicit Playwright assertion or locator wait
    // instead of a fixed delay whenever possible.
    await myPage.waitForTimeout(4000);

});

