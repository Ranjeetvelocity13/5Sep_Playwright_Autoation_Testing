import { test, expect } from "@playwright/test";

import { LoginPage } from "../pages1/LoginPage";
import { ForgotPasswordPage } from "../pages1/ForgotPasswordPage";
import Facebook from "../TestData/facebookLogin.json";
import { SauceLoginPage } from "../pages3/LoginPage";

test("Facebook Login Page Validation", async ({ page }) => {

    // Step 1: Create page class objects
    const login = new LoginPage(page);
    const forgot = new ForgotPasswordPage(page);

    // Step 2: Navigate to Facebook
    await login.openFacebook();

    // Step 3: Validate page URL
    await expect(page).toHaveURL(/facebook\.com/);

    // Step 4: Validate page title
    await expect(page).toHaveTitle(/Facebook/);

    // Step 5: Verify email textbox visibility
    await expect(login.emailTextBox).toBeVisible();

    // Step 6: Verify password textbox visibility
    await expect(login.passwordTextBox).toBeVisible();

    // Step 7: Verify email textbox is enabled
    await expect(login.emailTextBox).toBeEnabled();

    // Step 8: Verify password textbox is enabled
    await expect(login.passwordTextBox).toBeEnabled();

    // Step 9: Enter email address
    await login.enterEmail("test@gmail.com");

    // Step 10: Validate entered email
    await expect(login.emailTextBox).toHaveValue("test@gmail.com");

    // Step 11: Enter password
    await login.enterPassword("Test1234");

    // Step 12: Validate entered password
    await expect(login.passwordTextBox).toHaveValue("Test1234");

    // Step 13: Verify Login button visibility
    await expect(login.loginButton).toBeVisible();

    // Step 14: Verify Login button is enabled
    await expect(login.loginButton).toBeEnabled();

    // Step 15: Verify Forgot Password link visibility
    await expect(login.forgotPasswordLink).toBeVisible();

    console.log("Facebook Login Page Validation Completed");

});

test("Facebook Forgot Password Page Validation", async ({ page }) => {

    // Step 1: Create Login Page object
    const login = new LoginPage(page);

    // Step 2: Create Forgot Password Page object
    const forgot = new ForgotPasswordPage(page);

    // Step 3: Open Facebook
    await login.openFacebook();

    // Step 4: Verify Forgot Password link
    await expect(login.forgotPasswordLink).toBeVisible();

    // Step 5: Click Forgot Password
    await login.clickForgotPassword();

    // Step 6: Verify search textbox
    await expect(forgot.searchTextBox).toBeVisible();

    // Step 7: Verify Continue button
    await expect(forgot.continueButton).toBeVisible();

    // Step 8: Enter registered email
    await forgot.enterEmail("test@gmail.com");

    // Step 9: Validate entered email
    await expect(forgot.searchTextBox).toHaveValue("test@gmail.com");

    // Step 10: Verify Continue button is enabled
    await expect(forgot.continueButton).toBeEnabled();

    console.log("Forgot Password Page Validation Completed");

});

test("Facebook Login - Parameterization", async ({ page }) => {

    // Step 1: Create LoginPage object
    const login = new LoginPage(page);

    // Step 2: Navigate to Facebook
    await login.openFacebook();

    // Step 3: Verify Facebook page title
    await expect(page).toHaveTitle(/Facebook/);

    // Step 4: Verify email and password textboxes
    await expect(login.emailTextBox).toBeVisible();
    await expect(login.passwordTextBox).toBeVisible();

    // Step 5: Read test data from JSON file
    // username = Test@gmail.com
    // password = admin123

    // Step 6: Enter username from JSON
    await login.enterEmail(Facebook.username);

    // Step 7: Enter password from JSON
    await login.enterPassword(Facebook.password);

    // Step 8: Validate entered username
    await expect(login.emailTextBox)
        .toHaveValue(Facebook.username);

    // Step 9: Validate entered password
    await expect(login.passwordTextBox)
        .toHaveValue(Facebook.password);

    // Step 10: Verify Login button
    await expect(login.loginButton).toBeVisible();
    await expect(login.loginButton).toBeEnabled();

    console.log("Username:", Facebook.username);
    console.log("Facebook login form validation completed");

});

