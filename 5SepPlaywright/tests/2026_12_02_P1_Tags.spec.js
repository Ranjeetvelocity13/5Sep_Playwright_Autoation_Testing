
// Tags in Playwright

/*
Tags are labels used to categorize and selectively execute test cases
based on specific requirements.

Using tags, we can execute only the required test cases instead of
executing the entire test suite.

Example:
20 Smoke test cases
30 Regression test cases
25 Sanity test cases
20 Login test cases

Commonly used tags:
@smoke
@regression
@sanity
@login
@api
@e2e
*/

import { test, expect } from "@playwright/test";

// Login test cases
test("Login with Valid Credentials @Regression", async ({ page }) => {
    console.log("Login with Valid Credentials");
});

test("Login with Invalid Credentials @Regression", async ({ page }) => {
    console.log("Login with Invalid Credentials");
});

// Logout test cases
test("Logout with Valid Credentials @Smoke", async ({ page }) => {
    console.log("Logout with Valid Credentials");
});

test("Logout with Invalid Credentials @Smoke @Regression", async ({ page }) => {
    console.log("Logout with Invalid Credentials");
});

// Checkout test cases
test("Checkout with Valid Credentials @e2e @Sanity", async ({ page }) => {
    console.log("Checkout with Valid Credentials");
});

test("Checkout with Invalid Credentials @Sanity", async ({ page }) => {
    console.log("Checkout with Invalid Credentials");
});


/*
npx playwright test --grep "@Smoke"
npx playwright test --grep "@Sanity"
npx playwright test --grep "@e2e"
npx playwright test --grep "@Smoke|@Regression"

4. Important points for students
1. A single test case can have multiple tags.
2. Tags are case-sensitive. @Smoke and @smoke are different.
3. --grep is used to execute tests matching a regular expression.
4. Tags can be used for UI, API, Smoke, Regression, and E2E testing.
5. By default, Playwright can match tags written in test titles.
6. Tags help us avoid executing unnecessary test cases.
*/