
/*
SERIAL GROUP EXECUTION IN PLAYWRIGHT

test.describe.serial():

1. Executes all test cases inside the group sequentially.
2. The next test starts after the previous test finishes.
3. If a test fails, the remaining tests in that serial group are skipped.
4. Serial execution is useful when test cases depend on the successful
   execution of previous test cases.

IMPORTANT:
By default, Playwright executes tests independently.
Serial mode changes the execution behavior of tests in the group.
*/

import { test, expect } from "@playwright/test";
// test: Used to define test cases and test groups.
// expect: Used to perform assertions and validations.

// Creating a serial test group.
test.describe.serial("OrangeHRM", () => {

    // Test 1: First test case
    test("Test 1", async ({ page }) => {

        console.log("Test 1");

        // Assertion:
        // toBe() checks whether the actual value matches the expected value.
        // Here, 1 is not equal to 2, so the assertion FAILS.
        expect(1).toBe(2);
    });

    // Test 2: Second test case
    test("Test 2", async ({ page }) => {

        console.log("Test 2");

        // This test will be skipped because Test 1 failed.
        expect(2).toBe(2);
    });

    // Test 3: Third test case
    test("Test 3", async ({ page }) => {

        console.log("Test 3");

        // This test will also be skipped because Test 1 failed.
        expect(3).toBe(3);
    });
});
