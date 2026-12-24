# Playwright Test Fixtures - Detailed Guide

## 1. What is a fixture?

A fixture is a reusable piece of test setup that provides a value or service to a test. Playwright's built-in fixtures provide objects such as `page` and `browser`. You can also create your own fixtures for page objects, test users, API clients, or other resources.

Fixtures let tests ask for what they need instead of repeating setup code:

```js
import { test, expect } from "@playwright/test";

test("page has a title", async ({ page }) => {
    await page.goto("https://example.com");
    await expect(page).toHaveTitle(/Example/);
});
```

Here, Playwright provides the `page` fixture. It creates a browser page in an isolated browser context for the test and cleans it up afterward.

## 2. Why use fixtures?

Fixtures help make test suites:

- **Reusable:** define setup once and use it in many tests.
- **Isolated:** create a fresh test-scoped resource for each test.
- **Composable:** build one fixture from other fixtures.
- **Lazy:** regular fixtures are set up only when a test or another fixture asks for them.
- **Reliable:** teardown is tied to the fixture lifecycle, including when a test fails.
- **Readable:** tests declare the dependencies they need in the callback arguments.

Fixtures are not a replacement for every helper function. Use a fixture when a resource has a lifecycle, needs setup/cleanup, or is shared by many tests. Use an ordinary function for simple calculations or actions that do not need lifecycle management.

## 3. Built-in Playwright fixtures

| Fixture | What it provides |
|---|---|
| `page` | A browser page for UI interactions. It is isolated for each test. |
| `context` | A `BrowserContext`, which holds browser state such as cookies and permissions. |
| `browser` | The browser instance used by the current worker. |
| `browserName` | The name of the browser project, such as `chromium`, `firefox`, or `webkit`. |
| `request` | An isolated `APIRequestContext` for making HTTP requests. |

Example requesting more than one fixture:

```js
test("page and browser belong to a browser project", async ({ page, browser, browserName }) => {
    expect(page).toBeTruthy();
    expect(browser).toBeTruthy();
    expect(["chromium", "firefox", "webkit"]).toContain(browserName);
});
```

Only request fixtures that the test uses. Playwright sets up requested fixtures and their dependencies.

## 4. Fixture lifecycle: setup, use, teardown

A custom fixture is an asynchronous function. It performs setup, calls `use(value)` to provide the value to the test, and then performs teardown after the test is finished.

```js
import { test as base, expect } from "@playwright/test";

const test = base.extend({
    signedInPage: async ({ page }, use) => {
        await page.goto("https://example.com/login");
        await page.getByLabel("Username").fill("demo-user");
        const password = process.env.DEMO_PASSWORD;
        if (!password) {
            throw new Error("Set DEMO_PASSWORD before running this test.");
        }
        await page.getByLabel("Password").fill(password);
        await page.getByRole("button", { name: "Sign in" }).click();

        await use(page);

        // Runs after the test has finished using signedInPage.
        await page.close();
    },
});

test("opens the account page", async ({ signedInPage }) => {
    await expect(signedInPage).toHaveURL(/account/);
});
```

The code before `await use(...)` is setup. The value passed to `use` becomes available to the test. The code after `await use(...)` is teardown.

The built-in `page` fixture already manages page cleanup. In the example above, manually closing it is redundant and should normally be omitted. The teardown section is useful when the fixture owns a separate resource, such as a temporary account or file:

```js
const test = base.extend({
    temporaryUser: async ({ request }, use) => {
        const response = await request.post("/api/test-users", {
            data: { name: "playwright-test-user" },
        });
        const user = await response.json();

        try {
            await use(user);
        } finally {
            await request.delete(`/api/test-users/${user.id}`);
        }
    },
});
```

Use `try/finally` when cleanup must still be attempted if the test fails. If setup fails before `use` is reached, the value was never provided to a test; structure setup so partially created resources can also be cleaned up when necessary.

## 5. Creating custom test-scoped fixtures

Use `test.extend()` to add fixtures to Playwright's base `test` object:

```js
import { test as base, expect } from "@playwright/test";

const test = base.extend({
    greeting: async ({}, use) => {
        await use("Hello from a fixture");
    },
});

test("uses a custom fixture", async ({ greeting }) => {
    expect(greeting).toBe("Hello from a fixture");
});

export { test, expect };
```

The empty object `{}` means this fixture does not depend on other fixtures. A test-scoped fixture is created when needed and torn down after each test that uses it.

### A fixture that creates a page object

This is useful in a Page Object Model project:

```js
import { test as base } from "@playwright/test";
import { SauceLoginPage } from "../pages3/LoginPage";
import { InventoryPage } from "../pages3/InventoryPage";

const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new SauceLoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
});

export { test };
```

Use the fixtures in a spec:

```js
import { expect } from "@playwright/test";
import { test } from "./fixtures";

test("logs in", async ({ loginPage, inventoryPage }) => {
    await loginPage.goto("https://www.saucedemo.com/");
    await loginPage.login("standard_user", "secret_sauce");
    await expect(inventoryPage.pageTitle).toHaveText("Products");
});
```

This avoids constructing the same page objects in every test. Keep selectors and page-specific behavior in the page object, and keep the test focused on the user journey and its assertions.

## 6. Fixture dependencies and execution order

Fixtures can depend on other fixtures by naming them in the first argument:

```js
const test = base.extend({
    authenticatedPage: async ({ page, testUser }, use) => {
        await page.goto("/login");
        await page.getByLabel("Username").fill(testUser.username);
        await page.getByLabel("Password").fill(testUser.password);
        await page.getByRole("button", { name: "Sign in" }).click();
        await use(page);
    },
    testUser: async ({}, use) => {
        await use({ username: "demo-user", password: "example-only" });
    },
});
```

Playwright resolves the dependency graph:

1. Dependencies are set up before the fixture that uses them.
2. The test runs after its required fixtures are ready.
3. Teardown runs in reverse dependency order.

Do not depend on an assumed order between independent fixtures. If one resource must be ready before another, express that relationship as a fixture dependency.

Avoid circular dependencies: fixture `a` must not depend on fixture `b` while `b` also depends on `a`.

## 7. Test scope and worker scope

Fixtures have two supported scopes:

### Test-scoped (default)

- Created separately for each test that uses them.
- Torn down when that test finishes.
- Appropriate for pages, contexts, per-test data, and isolated API clients.

### Worker-scoped

- Created once for a worker process and shared by tests running in that worker.
- Torn down when that worker shuts down.
- Appropriate for expensive, reusable resources that are safe to share, such as a read-only connection or a worker-specific test account.

Example:

```js
const test = base.extend({
    workerLabel: [
        async ({}, use, workerInfo) => {
            await use(`worker-${workerInfo.workerIndex}`);
        },
        { scope: "worker" },
    ],
});
```

A worker-scoped fixture cannot depend on a test-scoped fixture because the test-scoped resource does not exist for the worker's entire lifetime. A test-scoped fixture may depend on a worker-scoped fixture.

Workers are separate processes. Do not treat worker-scoped state as global state shared by every worker. Retries or worker restarts can also cause worker fixtures to be set up again. For data that tests modify, prefer unique per-test records and clean them up.

There is no fixture scope that runs exactly once for the entire test run. If setup must run once before all projects, use Playwright's `globalSetup` or a setup project with project dependencies. Use worker scope when the resource should be created once per worker instead.

Example setup-project outline:

```js
import { defineConfig } from "@playwright/test";

export default defineConfig({
    projects: [
        {
            name: "setup",
            testMatch: /.*\.setup\.js/,
        },
        {
            name: "chromium",
            use: { browserName: "chromium" },
            dependencies: ["setup"],
        },
    ],
});
```

## 8. Automatic fixtures

An automatic fixture runs even when a test does not explicitly request it. Configure it with `{ auto: true }`.

```js
const test = base.extend({
    testLogging: [
        async ({}, use, testInfo) => {
            console.log(`Starting: ${testInfo.title}`);
            await use();
            console.log(`Finished: ${testInfo.title} (${testInfo.status})`);
        },
        { auto: true },
    ],
});
```

Use automatic fixtures for behavior that genuinely belongs in every test, such as attaching diagnostics. Do not make expensive setup automatic if only a few tests need it; ordinary lazy fixtures avoid unnecessary work.

An automatic fixture still has a scope. Without an explicit scope, it is test-scoped. It can also be worker-scoped when the work belongs to the worker lifecycle.

## 9. Option fixtures and configuration

Option fixtures let a test suite expose a configurable value that can be changed through `test.use()`.

```js
const test = base.extend({
    apiUrl: ["http://localhost:3000", { option: true }],
    apiClient: async ({ request, apiUrl }, use) => {
        await use({
            getHealth: () => request.get(`${apiUrl}/health`),
        });
    },
});

test.describe("staging API", () => {
    test.use({ apiUrl: "https://staging.example.test" });

    test("is available", async ({ apiClient }) => {
        const response = await apiClient.getHealth();
        expect(response.ok()).toBeTruthy();
    });
});
```

Use options for environment-specific settings such as a base URL or feature flag. Keep secrets out of source files; read them from environment variables or an approved secret store.

## 10. Fixtures versus hooks

| Use a fixture when... | Use a hook when... |
|---|---|
| Setup creates a value that tests need. | You need a small action before or after tests in one describe block. |
| Setup and cleanup should be reusable across files. | The setup is local and does not need to be injected into tests. |
| The resource has a meaningful lifecycle. | A simple `beforeEach` or `afterEach` is clearer. |
| Dependencies need to be composed automatically. | You are configuring a suite or performing a straightforward repeated step. |

Example hook:

```js
test.beforeEach(async ({ page }) => {
    await page.goto("https://example.com");
});
```

Example fixture when the initialized page is a reusable value:

```js
const test = base.extend({
    homePage: async ({ page }, use) => {
        await page.goto("https://example.com");
        await use(page);
    },
});
```

Do not create a custom fixture only to rename `page` unless the new name or setup adds useful meaning.

## 11. Fixture isolation for browser tests

Playwright's standard browser fixtures provide strong isolation:

- `browser` is reused by tests within a worker.
- A new `context` is created for each test by default.
- A new `page` is created for each test by default.
- Cookies, local storage, and session state do not normally leak between test contexts.

Avoid manually sharing a `Page` or `BrowserContext` between tests. Shared browser state makes tests order-dependent and harder to retry or run in parallel.

To configure a test's browser context, use Playwright's `use` options or `test.use()` rather than storing mutable state globally:

```js
test.use({
    viewport: { width: 1280, height: 800 },
    colorScheme: "light",
});
```

## 12. Authentication and storage-state patterns

For applications where logging in for every test is expensive, a setup project can save authenticated storage state and other projects can use it. A common pattern is:

1. Run a setup test that logs in and saves storage state.
2. Configure dependent projects to use that state.
3. Use a separate account or state for tests that change server-side account data.

For tests that create or modify data, do not assume authentication state also isolates backend data. Each test still needs unique records, cleanup, or a reset strategy.

Use worker-scoped authenticated accounts only when tests in that worker can safely share the account. If parallel tests mutate the same account, prefer per-worker or per-test accounts.

## 13. API and data fixtures

Fixtures can provide API clients, seed records, and cleanup operations:

```js
const test = base.extend({
    customer: async ({ request }, use) => {
        const createResponse = await request.post("/api/customers", {
            data: { name: "Playwright customer" },
        });
        expect(createResponse.ok()).toBeTruthy();
        const customer = await createResponse.json();

        try {
            await use(customer);
        } finally {
            const deleteResponse = await request.delete(
                `/api/customers/${customer.id}`
            );
            expect(deleteResponse.ok()).toBeTruthy();
        }
    },
});

test("shows the created customer", async ({ page, customer }) => {
    await page.goto(`/customers/${customer.id}`);
    await expect(page.getByText(customer.name)).toBeVisible();
});
```

Keep test data isolated. Generate unique identifiers when parallel tests could create records with the same key. Check cleanup responses rather than silently ignoring cleanup failures.

## 14. Overriding a built-in fixture

You can override a built-in fixture when the suite needs a consistent extension of its behavior. For example, a custom `page` fixture can set a standard viewport:

```js
const test = base.extend({
    page: async ({ page }, use) => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await use(page);
    },
});
```

Use overrides sparingly. If the behavior is only needed by a few tests, a separate named fixture or `test.use()` setting is usually easier to understand.

## 15. Combining fixture-based test objects

If different modules define their own extended `test` objects, Playwright provides `mergeTests()` to combine them:

```js
import { mergeTests } from "@playwright/test";
import { test as accountTest } from "./account.fixtures";
import { test as apiTest } from "./api.fixtures";

export const test = mergeTests(accountTest, apiTest);
```

Use this when independently maintained fixture sets need to be shared in one suite. For a small project, one fixture module is often simpler.

## 16. Test information inside a fixture

The third argument to a fixture function is `testInfo`. It provides information about the current test, such as its title, retry number, project, and output directory.

```js
const test = base.extend({
    diagnostic: async ({}, use, testInfo) => {
        const details = {
            title: testInfo.title,
            retry: testInfo.retry,
            outputDir: testInfo.outputDir,
        };
        await use(details);
    },
});
```

Use `testInfo.outputPath("filename")` when a fixture creates an artifact that should be written to the test's output directory. Avoid writing multiple parallel tests to the same fixed file path.

## 17. Fixture timeouts and slow setup

Fixture setup and teardown contribute to test execution time. If one fixture has legitimately slow setup, it can have its own timeout:

```js
const test = base.extend({
    remoteEnvironment: [
        async ({}, use) => {
            const environment = await createRemoteEnvironment();
            try {
                await use(environment);
            } finally {
                await destroyRemoteEnvironment(environment);
            }
        },
        { timeout: 60_000 },
    ],
});
```

Do not increase timeouts to hide a fixture that hangs or performs avoidable work. First check whether the fixture is requested unnecessarily, whether setup can be made faster, and whether teardown reliably completes.

## 18. Common mistakes

1. **Forgetting to call `use(value)`.** The test cannot receive the fixture value and may wait indefinitely or fail.
2. **Putting teardown before `await use(value)`.** That cleans up the resource before the test uses it.
3. **Using test-scoped dependencies in a worker fixture.** Worker scope outlives individual tests.
4. **Assuming worker fixtures are global.** They are scoped to a worker process.
5. **Sharing mutable state across tests.** This causes order-dependent and parallel-only failures.
6. **Making every fixture automatic.** Automatic setup can slow tests that do not need the resource.
7. **Ignoring cleanup failures.** Failed cleanup can leave stale users, records, or environments behind.
8. **Creating a fixture for a simple helper.** This adds lifecycle complexity without providing value.
9. **Using fixed shared test data in parallel tests.** Use unique records or isolate tests that modify the same data.
10. **Putting selectors in test files when the project uses page objects.** Keep selectors and page-specific interactions inside their page objects.
11. **Doing expensive setup in every test when worker reuse is safe.** Consider worker scope, but verify that shared state cannot cause interference.
12. **Doing mutable setup once per worker when tests modify it.** Prefer test-scoped setup or create a separate resource per worker.

## 19. Practical checklist

Before adding a fixture, ask:

- Does it provide a reusable value or resource?
- Should it be test-scoped or worker-scoped?
- Which fixtures does it depend on?
- Is setup lazy, or does it truly need `auto: true`?
- What cleanup must run if the test fails?
- Can tests run in parallel without sharing mutable state?
- Is an ordinary helper or hook simpler?
- Are secrets and environment-specific values kept out of source code?

## 20. Summary

- Built-in fixtures such as `page`, `context`, `browser`, and `request` are provided by Playwright.
- Create custom fixtures with `test.extend()`.
- Put setup before `await use(value)` and teardown after it.
- Test-scoped fixtures are the default; worker-scoped fixtures are shared only within one worker.
- Fixture dependencies express setup order; teardown happens in reverse dependency order.
- Use automatic fixtures only for work needed by every test.
- Use option fixtures for configurable values.
- Keep resources isolated, clean up reliably, and avoid shared mutable state.
