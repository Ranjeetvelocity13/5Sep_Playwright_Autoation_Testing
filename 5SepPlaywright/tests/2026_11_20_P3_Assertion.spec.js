// ======================================================
// ASSERTIONS IN PLAYWRIGHT
// ======================================================

// What is an Assertion?

// An assertion is used to verify whether the actual result
// matches the expected result.

// Assertions help us validate application behavior
// and identify failures during test execution.

/*
Types of Assertions in Playwright:

1. Hard Assertions
2. Soft Assertions
*/


import { test, expect } from "@playwright/test";


// ======================================================
// 1. HARD ASSERTION
// ======================================================

// What is a Hard Assertion?

// A hard assertion stops the execution of the current test
// immediately when an assertion fails.

// Remaining statements in that test will not execute.

// In Playwright, normal expect() is a hard assertion.

test("Hard Assertion", async () => {

    console.log("Statement 1");

    expect(5 + 5).toBe(10); // Pass

    console.log("Statement 2");

    expect(5 + 6).toBe(11); // Pass

    console.log("Statement 3");

    expect(5 + 7).toBe(11); // Fail: Actual result is 12

    console.log("Statement 4"); // Not executed

    expect(5 + 5).toBe(10); // Not executed

});


// ======================================================
// 2. HARD ASSERTION WITH SOFT ASSERTIONS
// ======================================================

// Normal expect() is a hard assertion.
// expect.soft() is a soft assertion.

// If a hard assertion fails, execution stops immediately.
// Soft assertions are collected and reported at the end
// of the test, provided execution reaches the end.

test("Hard Assertion and Soft Assertion", async () => {

    expect(5 + 5).toBe(10); // Pass

    expect(5 + 6).toBe(11); // Pass

    expect(5 + 7).toBe(11); // Fail: Hard assertion

    // The following statements will not execute.

    expect(5 + 5).toBe(10);

    expect.soft(5 + 5).toBe(10);

    expect.soft(5 + 5).toBe(10);

    expect.soft(5 + 6).toBe(11);

});


// ======================================================
// 3. SOFT ASSERTION
// ======================================================

// What is a Soft Assertion?

// A soft assertion allows the test execution to continue
// even if an assertion fails.

// Playwright collects the assertion failures and reports
// them at the end of the test.

// Syntax:
// expect.soft(actualValue).toBe(expectedValue);

test("Soft Assertion", async () => {

    console.log("Statement 1");

    expect.soft(5 + 5).toBe(10); // Pass

    console.log("Statement 2");

    expect.soft(5 + 6).toBe(11); // Pass

    console.log("Statement 3");

    expect.soft(5 + 7).toBe(11); // Fail: Actual result is 12

    console.log("Statement 4"); // Executed

    expect.soft(5 + 5).toBe(10); // Pass

    console.log("Statement 5");

    expect.soft(5 + 5).toBe(10); // Pass

    expect.soft(5 + 6).toBe(11); // Pass

    console.log("Test execution completed");

});


// ======================================================
// 4. DIFFERENCE BETWEEN HARD AND SOFT ASSERTIONS
// ======================================================

/*
Feature                 Hard Assertion       Soft Assertion
------------------------------------------------------------
Syntax                  expect()             expect.soft()
Failure behavior        Stops test           Continues test
Execution               Stops immediately    Continues
Failure reporting       Immediately           At test end
Multiple validations    Stops after failure  Collects failures
Usage                   Critical validation  Multiple validations
------------------------------------------------------------

*/


// ======================================================
// 5. PRACTICAL EXAMPLE: HARD ASSERTION
// ======================================================

// Consider a login application.

// We need to verify:
// 1. Login button is visible.
// 2. Dashboard is visible.
// 3. Welcome message is displayed.

// If the first critical assertion fails,
// the remaining test statements will not execute.

/*
test("Login Validation - Hard Assertion", async ({ page }) => {

    await page.goto("https://example.com");

    await expect(page.locator("#login"))
        .toBeVisible();

    await expect(page.locator("#dashboard"))
        .toBeVisible();

    await expect(page.locator("#welcome"))
        .toBeVisible();

});
*/


// ======================================================
// 6. PRACTICAL EXAMPLE: SOFT ASSERTION
// ======================================================

// Soft assertions are useful when we want to validate
// multiple independent elements in the same test.

/*
test("Login Validation - Soft Assertion", async ({ page }) => {

    await page.goto("https://example.com");

    await expect.soft(page.locator("#login"))
        .toBeVisible();

    await expect.soft(page.locator("#dashboard"))
        .toBeVisible();

    await expect.soft(page.locator("#welcome"))
        .toBeVisible();

});

*/


// ======================================================
// 7. IMPORTANT POINTS
// ======================================================

/*
1. Assertions are used to validate actual results
   against expected results.

2. Playwright provides two types of assertions:
   Hard and Soft.

3. expect() is used for hard assertions.

4. expect.soft() is used for soft assertions.

5. When a hard assertion fails, the current test stops
   executing immediately.

6. When a soft assertion fails, the test continues executing.

7. Playwright collects soft assertion failures and reports
   them at the end of the test.

8. If a hard assertion fails after a soft assertion,
   execution stops at the hard assertion.

9. Soft assertions do not mean the test will pass.
   The test is reported as failed if any soft assertion fails.

10. Use hard assertions for critical validations.

11. Use soft assertions when multiple independent validations
    should be completed even if some fail.

12. A soft assertion does not prevent other runtime errors
    or exceptions from stopping test execution.

13. Soft assertions should not be used blindly for every validation.
*/


// ======================================================
// 8. INTERVIEW QUESTIONS
// ======================================================

/*
Q1. What is an assertion in Playwright?

Q2. What are hard assertions?

Q3. What are soft assertions?

Q4. What is the difference between expect() and expect.soft()?

Q5. What happens when a hard assertion fails?

Q6. What happens when a soft assertion fails?

Q7. Does Playwright report soft assertion failures?

Q8. When should we use hard assertions?

Q9. When should we use soft assertions?

Q10. Can we use hard and soft assertions in the same test?

Q11. Does a test pass if one soft assertion fails?

Q12. What happens if a hard assertion fails after
     multiple soft assertions?
*/