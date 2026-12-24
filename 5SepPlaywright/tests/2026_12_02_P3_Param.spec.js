
import { test, expect } from "@playwright/test";
import userData from "../TestData/userData.json";

// Approach 1: Parameterization using a traditional for loop

for (let i = 0; i < userData.length; i++) {

    // Each iteration creates a separate Playwright test case.
    // i represents the current array index.

    test(`Print User Data - ${i + 1}`, async ({ page }) => {

        console.log("Username:", userData[i].username);
        console.log("Password:", userData[i].password);

    });
}

console.log("-----------------------------------");

// Approach 2: Parameterization using a for...of loop

for (const user of userData) {

    // Each iteration directly accesses the current object.
    // No array index is required.

    test(`Print Test Data - ${user.username}`, async ({ page }) => {

        console.log("Username:", user.username);
        console.log("Password:", user.password);

    });
}

/*

4. Important Playwright concepts
1. Each iteration creates a separate Playwright test.
2. Test cases are registered when Playwright loads the test file.
3. If the JSON file contains 5 objects, each loop creates 5 test cases.
4. Both loops can be used for Data-Driven Testing.
5. The page fixture is independent for each test.
6. You can dynamically generate test names using template literals.

*/