
/*
WHAT ARE HOOKS IN PLAYWRIGHT?

Hooks are special functions provided by Playwright Test.
They help us perform common operations before and after
executing test cases.

WHY DO WE USE HOOKS?

1. Navigate to an application before executing tests.
2. Perform common login operations before test execution.
3. Initialize test data.
4. Perform cleanup operations after test execution.
5. Reduce code duplication.

MAIN PLAYWRIGHT HOOKS:

1. test.beforeAll()  - Runs once before all tests in its scope.
2. test.beforeEach() - Runs before every test.
3. test.afterEach()  - Runs after every test.
4. test.afterAll()   - Runs once after all tests in its scope.
*/

import { test, expect } from "@playwright/test";

// --------------------------------------------------
// GROUP: HEADER TEST
// --------------------------------------------------

/*
test.describe():

Used to group related test cases.

Hooks declared inside this group apply only to the
test cases belonging to this group.
*/

test.describe("Header Test", () => {

    // --------------------------------------------------
    // AFTER EACH HOOK
    // --------------------------------------------------

    /*
    test.afterEach():

    Executes after every test case.

    In this example, it prints a completion message
    after each test execution.
    */

    test.afterEach(async () => {

        console.log("Execution Completed");
    });

    // --------------------------------------------------
    // BEFORE EACH HOOK
    // --------------------------------------------------

    /*
    test.beforeEach():

    Executes before every test case.

    Common operation:
    Navigate to the SauceDemo application.

    Since there are 2 test cases, this hook executes twice.
    Each test receives its own isolated page.
    */

    test.beforeEach(async ({ page }) => {

        console.log("----------------------------");
        console.log("Before Each Hook Started");

        // Navigate to SauceDemo login page.
        await page.goto("https://www.saucedemo.com/");

        console.log("Navigated to SauceDemo Application");
    });

    // --------------------------------------------------
    // TEST CASE 1: USERNAME FIELD VALIDATION
    // --------------------------------------------------

    test("Login page username field", async ({ page }) => {

        // Locate the username field using its ID.
        const username = page.locator("#user-name");

        // toBeVisible():
        // Checks whether the username field is visible.
        // Playwright automatically waits for the assertion.
        await expect(username).toBeVisible();

        console.log("Username Field is Visible");
    });

    // --------------------------------------------------
    // TEST CASE 2: PASSWORD FIELD VALIDATION
    // --------------------------------------------------

    test("Login page password field", async ({ page }) => {

        // Locate the password field using its ID.
        const password = page.locator("#password");

        // Validate whether the password field is visible.
        await expect(password).toBeVisible();

        console.log("Password Field is Visible");
    });

});


/*
PLAYWRIGHT HOOKS – COMPLETE NOTES

1. WHAT ARE HOOKS IN PLAYWRIGHT ?

    Hooks are special functions provided by Playwright Test that allow us to execute common operations before or after test cases.

WHY DO WE USE HOOKS ?

    1. Open an application before executing tests.
2. Navigate to a particular webpage.
3. Perform login operations before test execution.
4. Initialize test data.
5. Perform cleanup operations after test execution.
6. Reduce code duplication.
7. Manage common test preconditions.

--------------------------------------------------

    2. TYPES OF HOOKS IN PLAYWRIGHT

Playwright provides four main hooks:

1. test.beforeAll()
   Runs once before all tests in its scope.

2. test.beforeEach()
   Runs before every individual test.

3. test.afterEach()
   Runs after every individual test.

4. test.afterAll()
   Runs once after all tests in its scope.

--------------------------------------------------

    3. test.beforeAll()

1. Executes once before the first test in its scope.
2. Used for common initialization activities.
3. Useful for creating test data or establishing shared connections.
4. Does not execute before every test.

    SYNTAX:

test.beforeAll(async () => {
    console.log("Before All Hook");
});

EXAMPLE:

test.beforeAll(async () => {
    console.log("Before All - Executes Once");
});

test("Test 1", async ({ page }) => {
    console.log("Test 1");
});

test("Test 2", async ({ page }) => {
    console.log("Test 2");
});

OUTPUT CONCEPT:

Before All - Executes Once
Test 1
Test 2

--------------------------------------------------

    4. test.beforeEach()

1. Executes before every individual test case.
2. If there are five test cases, it executes five times.
3. Used for common preconditions.
4. Helps avoid writing the same code in every test.

    SYNTAX:

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
});

EXAMPLE:

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    console.log("Application Launched");
});

test("Test 1", async ({ page }) => {
    console.log("Test 1");
});

test("Test 2", async ({ page }) => {
    console.log("Test 2");
});

EXECUTION:

Before Each
Test 1

Before Each
Test 2

--------------------------------------------------

    5. test.afterEach()

1. Executes after every individual test case.
2. Used for cleanup activities.
3. Can be used to log test execution details.
4. Useful for clearing test - specific data or performing post - test operations.

    SYNTAX:

test.afterEach(async () => {
    console.log("After Each Hook");
});

EXAMPLE:

test.beforeEach(async () => {
    console.log("Before Each");
});

test.afterEach(async () => {
    console.log("After Each");
});

test("Test 1", async () => {
    console.log("Test 1");
});

test("Test 2", async () => {
    console.log("Test 2");
});

EXECUTION:

Before Each
Test 1
After Each

Before Each
Test 2
After Each

--------------------------------------------------

    6. test.afterAll()

1. Executes once after all tests in its scope finish.
2. Used for final cleanup activities.
3. Useful for closing shared connections and removing test data.
4. Does not execute after every test.

    SYNTAX:

test.afterAll(async () => {
    console.log("After All Hook");
});

EXAMPLE:

test.beforeAll(async () => {
    console.log("Before All");
});

test.afterAll(async () => {
    console.log("After All");
});

test("Test 1", async () => {
    console.log("Test 1");
});

test("Test 2", async () => {
    console.log("Test 2");
});

EXECUTION:

Before All
Test 1
Test 2
After All

--------------------------------------------------

    7. COMPLETE HOOK EXECUTION FLOW

When all four hooks are used together:

Before All
    |
    Before Each
        |
        Test 1
            |
            After Each
                |
                Before Each
                    |
                    Test 2
                        |
                        After Each
                            |
                            Before Each
                                |
                                Test 3
                                    |
                                    After Each
                                        |
                                        After All

IMPORTANT:

beforeAll() - Executes once per worker in its scope.
    beforeEach() - Executes before every test.
        afterEach() - Executes after every test.
            afterAll() - Executes once per worker in its scope.

--------------------------------------------------

    8. HOOKS INSIDE test.describe()

Hooks can be declared inside a test.describe() block.

When hooks are declared inside a group, they apply only to the tests belonging to that group and its nested groups.

    EXAMPLE:

test.describe("Login Module", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
        console.log("Login Before Each");
    });

    test.afterEach(async () => {
        console.log("Login After Each");
    });

    test("Verify Username", async ({ page }) => {
        await expect(page.locator("#user-name")).toBeVisible();
    });

    test("Verify Password", async ({ page }) => {
        await expect(page.locator("#password")).toBeVisible();
    });
});

test.describe("Product Module", () => {

    test.beforeEach(async ({ page }) => {
        console.log("Product Before Each");
        await page.goto("https://www.saucedemo.com/inventory.html");
    });

    test("Verify Product Page", async ({ page }) => {
        console.log("Product Test");
    });
});

IMPORTANT:

Login Module hooks will not execute for Product Module tests.

--------------------------------------------------

    9. PARENT AND CHILD HOOKS(NESTED GROUPS)

We can declare hooks inside parent and child test.describe() blocks.

    EXAMPLE:

test.describe("Application Testing", () => {

    test.beforeEach(async () => {
        console.log("Parent Before Each");
    });

    test.afterEach(async () => {
        console.log("Parent After Each");
    });

    test.describe("Login Module", () => {

        test.beforeEach(async () => {
            console.log("Child Before Each");
        });

        test.afterEach(async () => {
            console.log("Child After Each");
        });

        test("Valid Login", async () => {
            console.log("Valid Login Test");
        });
    });
});

EXECUTION ORDER:

Parent Before Each
Child Before Each
Valid Login Test
Child After Each
Parent After Each

IMPORTANT RULES:

1. Parent beforeEach() executes before child beforeEach().
2. Child afterEach() executes before parent afterEach().
3. Parent hooks apply to nested groups.
4. Child hooks apply only to their own group and nested groups.

--------------------------------------------------

    10. MULTIPLE HOOKS IN THE SAME GROUP

We can declare multiple hooks of the same type within a group.

    EXAMPLE:

test.describe("Login Tests", () => {

    test.beforeEach(async () => {
        console.log("Before Each 1");
    });

    test.beforeEach(async () => {
        console.log("Before Each 2");
    });

    test.afterEach(async () => {
        console.log("After Each 1");
    });

    test.afterEach(async () => {
        console.log("After Each 2");
    });

    test("Login Test", async () => {
        console.log("Test Execution");
    });
});

EXECUTION ORDER:

Before Each 1
Before Each 2
Test Execution
After Each 1
After Each 2

NOTE:
Hooks within the same scope execute in registration order.

--------------------------------------------------

    11. HOOKS WITH PLAYWRIGHT FIXTURES

Hooks can use Playwright fixtures such as:

1. browser
   Represents the browser instance.

2. context
   Represents an isolated browser context.

3. page
   Represents a browser tab.

4. request
   Used for API requests.

    EXAMPLE:

    test.beforeEach(async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
    });

test("Verify Login Page", async ({ page }) => {
    await expect(page.locator("#login-button")).toBeVisible();
});

IMPORTANT:

Playwright provides a fresh isolated page and context for each test by default.

The page created through the beforeEach() fixture is available to that particular test.

--------------------------------------------------

    12. DIFFERENCE BETWEEN beforeAll AND beforeEach

beforeAll():

1. Executes once per worker in its scope.
2. Used for shared initialization.
3. Does not receive the normal test - scoped page fixture.
4. Useful for shared connections and common setup.

    beforeEach():

1. Executes before every test.
2. Used for individual test setup.
3. Can receive the page fixture.
4. Useful for navigating to an application or login page.

--------------------------------------------------

    13. DIFFERENCE BETWEEN HOOKS AND NORMAL TEST STEPS

HOOKS:

1. Used for common setup and cleanup.
2. Execute automatically around test cases.
3. Reduce code duplication.
4. Examples: beforeEach(), afterEach().

TEST STEPS:

1. Used for actual test functionality.
2. Execute inside the test body.
3. Validate application behavior.
4. Examples: click(), fill(), expect().

--------------------------------------------------

    14. IMPORTANT HOOK EXECUTION RULES

1. beforeAll() runs before the tests in its scope.
2. beforeEach() runs before each test.
3. afterEach() runs after each test, including when a test fails.
4. afterAll() runs after the tests in its scope.
5. Hooks can be declared at file level or inside test.describe().
6. Hooks can be nested.
7. Parent and child hooks follow a defined execution order.
8. Hooks can use Playwright fixtures.
9. Multiple hooks of the same type are allowed.
10. Hooks help avoid repetitive code.
11. Hooks should not contain unrelated test assertions.
12. Hooks can be asynchronous and use await.
13. If beforeEach() fails, the corresponding test does not execute normally, but teardown hooks can still run.
14. If beforeAll() fails, tests in its scope cannot proceed normally.
15. Hook execution can be affected by retries and parallel workers.

--------------------------------------------------

    15. HOOKS VS SERIAL EXECUTION

HOOKS:

1. Manage setup and cleanup.
2. beforeEach() runs before tests.
3. afterEach() runs after tests.
4. Example: Navigate to the login page.

SERIAL EXECUTION:

1. Controls test execution order.
2. Tests execute sequentially.
3. Failure skips subsequent dependent tests.
4. Example: Login -> Create User -> Verify User.

    IMPORTANT:
Hooks and serial execution solve different problems.
They can also be used together.

--------------------------------------------------

    16. BEST PRACTICES FOR USING HOOKS

1. Use beforeEach() for independent test setup.
2. Use afterEach() for test - specific cleanup.
3. Use beforeAll() for genuinely shared initialization.
4. Use afterAll() for releasing shared resources.
5. Keep hooks simple and focused.
6. Avoid putting too many unrelated operations inside one hook.
7. Prefer independent tests over dependent test sequences.
8. Avoid fixed waitForTimeout() when condition - based waiting is available.
9. Use test.describe() to organize hooks by module.
10. Do not use hooks as a replacement for actual test validations.

--------------------------------------------------

    17. PRACTICE ASSIGNMENTS FOR STUDENTS

1. Open SauceDemo before every test.
2. Print a message after every test.
3. Initialize common test data once.
4. Perform cleanup after all tests.
5. Create Login and Product groups with separate hooks.
6. Create parent and child groups with hooks.
7. Create two beforeEach() hooks in one group.
8. Use page fixture inside beforeEach().
9. Create three tests and observe hook execution.
10. Run tests with one and multiple workers.

--------------------------------------------------

    18. INTERVIEW QUESTIONS

1. What are Hooks in Playwright ?
    2. What are the four main hooks in Playwright ?
        3. What is the difference between beforeAll() and beforeEach() ?
            4. What is the difference between afterAll() and afterEach() ?
                5. How many times does beforeEach() execute if there are five tests ?
                    6. Can we use page inside beforeAll() ?
                        7. Can we declare hooks inside test.describe() ?
                            8. Can we create nested hooks ?
                                9. What is the execution order of parent and child hooks ?
                                    10. What happens if a test fails ? Will afterEach() execute ?
                                        11. Can we declare multiple beforeEach() hooks ?
                                            12. Can hooks use Playwright fixtures ?
                                                13. What happens if beforeEach() fails ?
                                                    14. What is the difference between hooks and fixtures ?
                                                        15. What is the difference between hooks and serial execution ?
                                                            16. Can hooks execute when tests run in parallel ?
                                                                17. Does beforeAll() execute once globally when using multiple workers?
18. What are the best practices for using hooks?

--------------------------------------------------

    FINAL TRAINER TAKEAWAY

beforeAll() - Common setup once.
    beforeEach() - Setup before every test.
        afterEach() - Cleanup after every test.
            afterAll() - Final cleanup once.

Hooks help us write clean, reusable, maintainable and well - organized automation test scripts.

*/