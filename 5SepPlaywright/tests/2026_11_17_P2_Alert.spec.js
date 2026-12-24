import { test, expect } from "@playwright/test";

const BASE_URL = "https://the-internet.herokuapp.com/javascript_alerts";

// ======================================================
// HANDLING JAVASCRIPT SIMPLE ALERT
// ======================================================

/*
THEORY:

A JavaScript Alert is a browser popup that displays
a message with an OK button.

In Playwright, we handle JavaScript alerts using
the dialog event.

Important methods:

1. page.on("dialog", callback)
   Registers an event listener to handle browser dialogs.

2. dialog.type()
   Returns the dialog type: alert, confirm, or prompt.

3. dialog.message()
   Returns the message displayed in the dialog.

4. dialog.accept()
   Accepts the dialog by clicking OK.

5. dialog.dismiss()
   Dismisses the dialog by clicking Cancel.

IMPORTANT:
Register the dialog event listener BEFORE clicking
the button that triggers the alert.
*/

test("Handle JavaScript Simple Alert", async ({ page }) => {

    await page.goto(BASE_URL);

    // Register dialog event listener
    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());

        // Get alert message
        const alertMessage = dialog.message();

        console.log("Alert Message:", alertMessage);

        // Validate alert message
        expect(alertMessage).toBe("I am a JS Alert");

        // Accept alert
        await dialog.accept();
    });

    // Click JS Alert button
    await page.locator('//button[@onclick="jsAlert()"]').click();

    // Validate result after accepting alert
    await expect(page.locator("#result"))
        .toHaveText("You successfully clicked an alert");

    console.log("Simple alert handled successfully");

});


// ======================================================
// HANDLING JAVASCRIPT CONFIRM ALERT
// ======================================================

/*
THEORY:

A JavaScript Confirm Alert displays a message with
two buttons:

1. OK     - Accepts the confirmation.
2. Cancel - Dismisses the confirmation.

Playwright methods:

dialog.accept()  - Clicks OK.
dialog.dismiss() - Clicks Cancel.

The dialog.type() returns "confirm".
*/

test("Handle JavaScript Confirm Alert", async ({ page }) => {

    await page.goto(BASE_URL);

    // Register dialog event listener
    page.on("dialog", async (dialog) => {

        console.log("Dialog Type:", dialog.type());

        // Get confirmation message
        const alertMessage = dialog.message();

        console.log("Dialog Message:", alertMessage);

        // Validate dialog message
        expect(alertMessage).toBe("I am a JS Confirm");

        // Dismiss confirmation alert
        await dialog.dismiss();
    });

    // Click JS Confirm button
    await page.locator('//button[@onclick="jsConfirm()"]').click();

    // Validate result after clicking Cancel
    await expect(page.locator("#result"))
        .toHaveText("You clicked: Cancel");

    console.log("Confirm alert handled successfully");

});


// ======================================================
// IMPORTANT POINTS
// ======================================================

/*
1. JavaScript dialogs are handled using the "dialog" event.

2. Register page.on("dialog") before triggering the dialog.

3. dialog.type() identifies the type of dialog.

4. dialog.message() retrieves the dialog message.

5. dialog.accept() clicks the OK button.

6. dialog.dismiss() clicks the Cancel button.

7. If a dialog listener is not registered, Playwright
   automatically dismisses dialogs by default.

8. The dialog event listener should be asynchronous
   when using await inside its callback.

9. Use assertions to validate the result after handling
   the dialog.
*/


// ======================================================
// INTERVIEW QUESTIONS
// ======================================================

/*
Q1. How do you handle JavaScript alerts in Playwright?

Answer:
Using the page.on("dialog") event listener.

Q2. What are the three types of JavaScript dialogs?

Answer:
1. Alert
2. Confirm
3. Prompt

Q3. What is the difference between accept() and dismiss()?

Answer:
accept() clicks OK, whereas dismiss() clicks Cancel.

Q4. What is the use of dialog.message()?

Answer:
It retrieves the message displayed in the dialog.

Q5. What is the use of dialog.type()?

Answer:
It identifies whether the dialog is alert, confirm,
or prompt.

Q6. Why should we register the dialog event before
    clicking the button?

Answer:
To ensure the event listener is ready to handle
the dialog as soon as it appears.

Q7. What happens if we do not handle a JavaScript dialog?

Answer:
Playwright automatically dismisses dialogs by default
when no dialog listener is registered.

Q8. Does page.on("dialog") handle browser dialogs
    or HTML popup elements?

Answer:
It handles native browser dialogs such as alert,
confirm, and prompt. HTML popups are handled using
normal Playwright locators.

Question: Does Playwright handle JavaScript alerts automatically?

Answer: Yes. Playwright automatically dismisses JavaScript dialogs when no dialog 
event listener is registered. If we register page.on("dialog"), we must explicitly 
call accept() or dismiss() to handle the dialog.

Remember: Automatic handling applies to native JavaScript dialogs, not custom 
HTML popups, cookie banners, or modal windows.


Question: Why do we write page.on("dialog") before clicking the button that opens the alert?
Answer:
"In Playwright, alerts are handled using the dialog event. Since a JavaScript alert appears immediately after the user action, Playwright must already be listening for that event before the alert is triggered.
The page.on('dialog') method registers an event listener. When we click a button that opens an alert, the browser immediately creates the dialog and Playwright fires the dialog event. If the listener is already registered, it catches the event and allows us to handle the alert using methods like dialog.accept() or dialog.dismiss().
If we register the listener after clicking the button, the alert may already have appeared and the event has already fired. In that case, the listener misses the event because events cannot be captured after they have occurred.
That's why the best practice is to always register the dialog listener before performing the action that triggers the alert."
Or "We register page.on('dialog') before clicking because alerts appear immediately after the action. The dialog event is fired as soon as the browser creates the alert. If the listener is registered after the click, it misses the event since it has already occurred. Therefore, Playwright recommends registering the listener first so it can immediately handle the alert using accept() or dismiss().”


If the Interviewer Asks: "What Happens Internally?"
You can answer:
"Internally, Playwright communicates with the browser using the browser automation protocol. 
When a JavaScript dialog is created, the browser sends a dialog event to Playwright. Playwright checks whether a dialog event listener is registered. If it finds one, it executes the callback and exposes the dialog object. We can then read the message, check the dialog type, and call accept() or dismiss(). After the dialog is handled, the browser resumes normal execution.”
*/

test("Multiple Tabs", async ({ browser }) => {

    const context = await browser.newContext();

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto("https://www.google.com");
    await page2.goto("https://www.amazon.in");

    await page1.waitForTimeout(3000);
    await page2.waitForTimeout(3000);

});

test("Block Notifications", async ({ browser }) => {

    const context = await browser.newContext();

    await context.grantPermissions(['notifications']);
    await context.grantPermissions([]);

    const page = await context.newPage();

    await page.goto("https://now.hdfc.bank.in/");

    await page.waitForTimeout(3000);

});

test.only("Block Notifications 1", async ({ page }) => {

    await context.grantPermissions([]);

    await page.goto("https://now.hdfc.bank.in/");

    await page.waitForTimeout(3000);

});