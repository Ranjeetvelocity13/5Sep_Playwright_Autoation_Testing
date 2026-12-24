
/*
HOOKS IN PLAYWRIGHT

Hooks are special functions provided by Playwright Test.
They allow us to execute common code before or after test cases.

MAIN PLAYWRIGHT HOOKS:

1. test.beforeAll()
   Runs once before all tests in the test file or describe block.

2. test.beforeEach()
   Runs before every individual test case.

3. test.afterEach()
   Runs after every individual test case.

4. test.afterAll()
   Runs once after all test cases are completed.

EXECUTION FLOW:

beforeAll()
    |
    |--- beforeEach()
    |       Test 1
    |--- afterEach()
    |
    |--- beforeEach()
    |       Test 2
    |--- afterEach()
    |
    |--- beforeEach()
    |       Test 3
    |--- afterEach()
    |
afterAll()

IMPORTANT:
beforeAll() and afterAll() execute only once per worker
for the applicable test scope.

beforeEach() and afterEach() execute for every test.
*/

import { test, expect } from "@playwright/test";
// test: Used to define test cases and hooks.
// expect: Used to perform assertions and validations.
// Note: expect is imported but not used in this example.

// --------------------------------------------------
// 1. BEFORE ALL HOOK
// --------------------------------------------------

/*
test.beforeAll():

1. Executes once before the first test in its scope.
2. Useful for common setup activities.
3. Example: Initializing test data or starting a test service.
4. It does not run before every test.

IMPORTANT:
beforeAll() is not used to share the same page between tests.
*/

test.beforeAll("Before All Hook", async () => {

    console.log("============== Before All ===================");
    console.log("Runs once before all test cases");
});

// --------------------------------------------------
// 2. BEFORE EACH HOOK
// --------------------------------------------------

/*
test.beforeEach():

1. Executes before every test case.
2. If there are 3 tests, it executes 3 times.
3. Useful for common preconditions.
4. Example: Navigating to the application login page.
*/

test.beforeEach("Before Each Hook", async () => {

    console.log("============== Before Each ===================");
    console.log("Runs before every individual test case");
});

// --------------------------------------------------
// 3. AFTER EACH HOOK
// --------------------------------------------------

/*
test.afterEach():

1. Executes after every test case.
2. If there are 3 tests, it executes 3 times.
3. Useful for cleanup activities.
4. Example: Logging test results or clearing test-specific data.
*/

test.afterEach("After Each Hook", async () => {

    console.log("============== After Each ===================");
    console.log("Runs after every individual test case");
});

// --------------------------------------------------
// 4. TEST CASES
// --------------------------------------------------

test("Test 1", async () => {

    console.log("Test 1");
});

test("Test 2", async () => {

    console.log("Test 2");
});

test("Test 3", async () => {

    console.log("Test 3");
});

// --------------------------------------------------
// 5. AFTER ALL HOOK
// --------------------------------------------------

/*
test.afterAll():

1. Executes once after all tests in its scope are completed.
2. Useful for final cleanup activities.
3. Example: Closing shared connections or cleaning test data.
*/

test.afterAll("After All Hook", async () => {

    console.log("============== After All ===================");
    console.log("Runs once after all test cases");
});
