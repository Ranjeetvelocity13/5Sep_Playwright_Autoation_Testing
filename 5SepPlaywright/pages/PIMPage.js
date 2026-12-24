
/*
============================================================
PIM PAGE - PAGE OBJECT MODEL (POM)
============================================================

File Name: PIMPage.js

Purpose:
This class contains the locators and validation methods
related to the OrangeHRM PIM (Personal Information Management) page.

Responsibilities:
1. Store PIM page locators.
2. Verify the PIM page header.
3. Maintain PIM-related validation methods in one place.

============================================================
*/

// STEP 1: IMPORT EXPECT FROM PLAYWRIGHT

// expect is used to perform assertions.
// Assertions verify whether the actual application result
// matches the expected result.

import { expect } from "@playwright/test";


// STEP 2: CREATE A PIM PAGE CLASS

// The PIMPage class represents the OrangeHRM PIM page.
// All PIM-related locators and validation methods are maintained here.

export class PIMPage {

    // STEP 3: CREATE A CONSTRUCTOR

    // The constructor executes automatically when an object
    // of the PIMPage class is created.
    //
    // page is received as a parameter from the Playwright test.
    // It represents the current browser page.

    constructor(page) {

        // STEP 4: STORE THE PAGE OBJECT

        // this.page stores the received page object.
        // We can reuse this.page throughout the class.

        this.page = page;


        // STEP 5: IDENTIFY AND STORE THE PIM PAGE HEADER LOCATOR

        // Locate the PIM page header using its CSS class.
        // .oxd-topbar-header-title is a CSS class selector.
        // This locator identifies the page header element.

        this.pageHeader = page.locator(".oxd-topbar-header-title");

    }


    // STEP 6: CREATE A HEADER VERIFICATION METHOD

    // verifyHeader() is a user-defined asynchronous method.
    // It verifies whether the PIM page header displays the expected text.

    async verifyHeader() {

        // STEP 6.1:
        // Verify that the page header contains the text "PIM".
        //
        // toHaveText() is a Playwright auto-retrying assertion.
        // It waits until the expected text appears or the timeout expires.

        await expect(this.pageHeader).toHaveText("PIM");

    }

}

// END OF PIM PAGE CLASS
