
// Tags in Playwright
// Tags are labels added to test cases to categorize and identify specific tests.
// They help us execute selected test cases based on their tags.

// Commonly used tags:
// @smoke
// @sanity
// @regression
// @e2e

import { test, expect } from "@playwright/test";

// Test case with @Smoke tag
test("Login Test @Smoke", async ({ page }) => {
    console.log("Login test executed");
});

// Test case with @Regression tag
test("Add to Cart Test @Regression", async ({ page }) => {
    console.log("Add to Cart Test");
});

// Test case with @E2E tag
test("Checkout Test @E2E @Regression", async ({ page }) => {
    console.log("Checkout Test");
});

// Test case with multiple tags
test("Completed Purchase Flow Test @Smoke @Ranjeet", async ({ page }) => {
    console.log("Completed Purchase Flow Test");
});

/*
npx playwright test --grep "@Smoke"
npx playwright test --grep "@Regression"
npx playwright test --grep "@E2E"
npx playwright test --grep "@Ranjeet"
npx playwright test --grep "@Smoke|@Regression"

Important points for students
1. Tags are used to categorize test cases.
2. A test case can have multiple tags.
3. Tags are case-sensitive. @Smoke and @smoke are different.
4. Use --grep to execute tests matching a tag or regular expression.
5. Tags are not special Playwright keywords; they are labels matched from test titles or configured annotations.
6. You can use tags to execute smoke, sanity, regression, and end-to-end test suites independently.
*/