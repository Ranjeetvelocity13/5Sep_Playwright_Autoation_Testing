import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { PIMPage } from "../pages/PIMPage";
import { DashboardPage } from "../pages/Dashboard";

test("Verify PIM page header", async ({ page }) => {

    // Create objects of page classes
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PIMPage(page);

    // Navigate to OrangeHRM login page
    await loginPage.goto();

    // Login to the application
    await loginPage.login("Admin", "admin123");

    // Navigate to PIM module
    await dashboardPage.gotoPIM();

    // Verify PIM page header
    await pimPage.verifyHeader();

});