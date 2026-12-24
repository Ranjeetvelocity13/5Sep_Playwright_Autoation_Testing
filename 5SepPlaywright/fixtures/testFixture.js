import { test as base, expect } from "@playwright/test";


// `base`
// ------
// This is Playwright's original test object. It contains all built-in fixtures
// such as `page`, `browser`, `context`, and `request`.
//
// The name `base` is only a local variable name. It can be changed to any
// valid JavaScript name. The fixture is not a special Playwright keyword.
const test = base.extend({

    // `base.extend(...)`
    // -----------------
    // This method creates a customized test object.
    // It keeps Playwright's built-in fixtures and adds any fixtures listed
    // inside this object.

    // `myPage`
    // --------
    // `myPage` is a custom fixture created by this project.
    // A test can request it as `{ myPage }` in the test callback.
    //
    // `async ({ page }, use)`
    // ----------------------
    // - `page` is a built-in Playwright fixture.
    // - It provides a browser tab for browser automation.
    // - `use` is the Playwright function that passes the prepared fixture to
    //   the test and waits until the test is complete.
    myPage: async ({ page }, use) => {

        // Setup step:
        // Navigate to Facebook before the test starts using this fixture.
        await page.goto("https://www.facebook.com/");

        // `use(page)`
        // ----------
        // Pass the already-navigated page object to the test callback.
        // Code written after this line can perform teardown after the test.
        // In this fixture, setup happens before `use(page)` and teardown would
        // happen after `use(page)`.
        await use(page);

        // Teardown example:
        // No manual cleanup is required here because Playwright closes the
        // browser context and page after the test. Add cleanup code here when
        // the fixture owns other resources, such as database connections,
        // downloaded files, or server processes.
    }

});

export { test, expect };