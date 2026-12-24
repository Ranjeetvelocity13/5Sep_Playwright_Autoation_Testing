
/*
============================================================
PAGE OBJECT MODEL (POM) IN PLAYWRIGHT
============================================================

Recommended folder structure:

tests/
    login.spec.js

pages/
    LoginPage.js

utils/
    (Utility files, if required)

WHAT IS POM?

Page Object Model (POM) is a design pattern used in test
automation to separate page elements and page actions
from test cases.

In POM:
1. Locators are maintained inside page classes.
2. Page actions are written as methods.
3. Test cases call these methods to perform operations.
4. If a locator changes, we update it in one place.

============================================================
*/

// STEP 1: CREATE A CLASS

// The class represents the OrangeHRM Login Page.
// It contains the locators and actions related to the login page.

export class LoginPage {

    // STEP 2: CREATE A CONSTRUCTOR

    // The constructor is a special method.
    // It executes automatically when an object of this class is created.
    // The page parameter receives the Playwright page fixture
    // from the test file.

    constructor(page) {

        // STEP 3: STORE THE PAGE OBJECT

        // this.page stores the received page object.
        // We can use this.page throughout the class.
        // It allows us to interact with the browser page.

        this.page = page;


        // STEP 4: IDENTIFY AND STORE WEB ELEMENT LOCATORS

        // Locate the Username input field using XPath.
        // page.locator() identifies the web element.
        // It does not perform any action immediately.

        this.usernameInput = page.locator('//input[@name="username"]');


        // Locate the Password input field using XPath.

        this.passwordInput = page.locator('//input[@name="password"]');


        // Locate the Login button using its type attribute.

        this.loginButton = page.locator('//button[@type="submit"]');

    }


    // STEP 5: CREATE A NAVIGATION METHOD

    // goto() is a user-defined asynchronous method.
    // It navigates the browser to the OrangeHRM login page.
    // We use this.page because the page object is stored in the constructor.

    async goto() {

        await this.page.goto(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
        );

    }


    // STEP 6: CREATE A LOGIN METHOD

    // login() is a user-defined asynchronous method.
    // It accepts two parameters:
    // username - stores the username provided by the test case.
    // password - stores the password provided by the test case.

    async login(username, password) {

        // STEP 6.1:
        // Enter the username into the Username input field.
        // usernameInput refers to the locator created in the constructor.
        // fill() enters the provided username.

        await this.usernameInput.fill(username);


        // STEP 6.2:
        // Enter the password into the Password input field.
        // fill() enters the provided password.

        await this.passwordInput.fill(password);

        // STEP 6.3:
        // Click on the Login button.
        // This submits the login form.

        await this.loginButton.click();
    }
}
// END OF LOGIN PAGE CLASS

