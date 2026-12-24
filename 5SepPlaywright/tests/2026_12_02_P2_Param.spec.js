/*
1. What is Parameterization?
Parameterization is a technique used to execute the same test case with multiple sets of input data without writing separate test cases for every input.

Benefits:
1. Avoids duplicate test code.
2. Improves test coverage.
3. Makes test maintenance easier.
4. Supports Data-Driven Testing.
5. Allows testing with valid, invalid, and boundary data.

Different ways to perform parameterization:

- JavaScript arrays
- JSON files
- Excel sheets
- CSV files

*/


// Parameterization in Playwright
/*
Parameterization is a technique used to execute the same test case
with multiple sets of input data without writing separate test cases
for every input.

Benefits:
1. Avoids duplicate test code.
2. Improves test coverage.
3. Makes test maintenance easier.
4. Supports Data-Driven Testing.
*/

// Import Playwright test and expect
import { test, expect } from "@playwright/test";

// Multiple sets of login test data
const loginData = [
    { username: "admin", password: "admin123" },
    { username: "user1", password: "user123" },
    { username: "invalid", password: "wrong123" }
];

// Iterate through each object in the array
for (const data of loginData) {

    // A separate test is created for each data set
    test(`Login Test - ${data.username}`, async ({ page }) => {

        console.log("Username:", data.username);
        console.log("Password:", data.password);

        console.log("----------------------");
    });
}

/*
3. How does the code execute?
The loginData array contains three objects.
Test case	Username	Password
Login Test - admin	admin	admin123
Login Test - user1	user1	user123
Login Test - invalid	invalid	wrong123

4. Important concepts to explain
1. Why use an array of objects?

Each object represents one set of test data. We can store multiple usernames and passwords in the same array.

2. What is for...of?

The for...of loop iterates through each object in the array.

3. What is data.username?

It accesses the username property from the current object.

*/