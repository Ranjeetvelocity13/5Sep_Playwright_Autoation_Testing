
/*
============================================================
DASHBOARD PAGE - PAGE OBJECT MODEL (POM)
============================================================

File Name: DashboardPage.js

Purpose:
This class contains the locators and actions related to
the OrangeHRM Dashboard page.

Responsibilities:
1. Store Dashboard page locators.
2. Navigate to the Admin module.
3. Navigate to the PIM module.
4. Maintain Dashboard-related actions in one place.

============================================================
*/

// STEP 1: CREATE A DASHBOARD PAGE CLASS

// The DashboardPage class represents the OrangeHRM Dashboard.
// All Dashboard-related locators and actions are maintained here.

export class DashboardPage {

    // STEP 2: CREATE A CONSTRUCTOR

    // The constructor executes automatically when an object
    // of the DashboardPage class is created.
    //
    // page is received as a parameter from the Playwright test.
    // It represents the current browser page.

    constructor(page) {

        // STEP 3: STORE THE PAGE OBJECT

        // this.page stores the received page object.
        // We can reuse this.page throughout the class.

        this.page = page;


        // STEP 4: IDENTIFY AND STORE WEB ELEMENT LOCATORS

        // Locate the Dashboard heading using the h6 tag.
        // This locator can be used to verify that the Dashboard is displayed.

        this.header = page.locator("h6");


        // Locate the Admin menu using XPath text().
        // This locator identifies the element containing the text 'Admin'.

        this.adminMenu = page.locator("//span[text()='Admin']");


        // Locate the PIM menu using XPath text().
        // This locator identifies the element containing the text 'PIM'.

        this.pimMenu = page.locator("//span[text()='PIM']");

    }


    // STEP 5: CREATE A METHOD TO NAVIGATE TO THE ADMIN MODULE

    // gotoAdmin() is a user-defined asynchronous method.
    // It clicks on the Admin menu.
    // await waits until the click operation is completed.

    async gotoAdmin() {

        await this.adminMenu.click();

    }


    // STEP 6: CREATE A METHOD TO NAVIGATE TO THE PIM MODULE

    // gotoPIM() is a user-defined asynchronous method.
    // It clicks on the PIM menu.
    // await waits until the click operation is completed.

    async gotoPIM() {

        await this.pimMenu.click();

    }

}

// END OF DASHBOARD PAGE CLASS
