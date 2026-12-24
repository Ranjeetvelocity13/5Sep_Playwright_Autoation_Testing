import { test, expect } from "@playwright/test";

// ======================================================
// HANDLING DYNAMIC DROPDOWN - AMAZON
// ======================================================

/*
IMPORTANT POINTS:

1. Dynamic dropdown suggestions are displayed based on
   the text entered by the user.

3. We use locator() to identify all matching suggestions.

4. count() returns the total number of matching elements.

5. nth(i) is used to access a particular suggestion.
   Index starts from 0.

6. textContent() retrieves the text of an element.

7. trim() removes unnecessary spaces.

8. includes() checks whether the required text is present.

9. toLowerCase() makes the text comparison case-insensitive.

10. matchFound is a Boolean variable:
    false = Required suggestion not found.
    true  = Required suggestion found.

11. break terminates the loop after selecting the
    required suggestion.

12. expect(matchFound).toBeTruthy() verifies that the
    required suggestion was found.

13. Amazon may change its HTML structure or suggestions.
    Verify the locator and expected suggestion before
    executing the test.
*/


// ======================================================
// EXAMPLE: AMAZON DYNAMIC DROPDOWN
// ======================================================

test("Handle Dynamic Dropdown", async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    await page.waitForLoadState("domcontentloaded");

    // Enter search keyword
    await page.locator("#twotabsearchtextbox").fill("mobile");

    // Locate dynamic suggestions
    const suggestedOption = page.locator('//div[@role="button"]/span');

    await expect(suggestedOption.first()).toBeVisible();

    // Get total suggestions
    const totalSuggestion = await suggestedOption.count();

    console.log("Total Suggestions:", totalSuggestion);

    expect(totalSuggestion).toBeGreaterThan(0);

    // Print all available suggestions
    for (let i = 0; i < totalSuggestion; i++) {

        const text = await suggestedOption.nth(i).textContent();

        const suggestText = text ? text.trim() : "";

        console.log(`${i + 1}: ${suggestText}`);
    }

    // Find and select the required suggestion
    let matchFound = false;

    for (let i = 0; i < totalSuggestion; i++) {

        const text = await suggestedOption.nth(i).textContent();

        const suggestText = text ? text.trim() : "";

        console.log(`Checking: ${suggestText}`);

        if (suggestText.toLowerCase().includes("phone under 30000")) {

            console.log(`Match Found: ${suggestText}`);

            await suggestedOption.nth(i).click();

            matchFound = true;

            break;
        }
    }

    // Verify matching suggestion was found
    await expect(matchFound).toBeTruthy();

    console.log("Mobile suggestion found successfully");

});


test.only("Page screesnht", async ({ page }) => {

    //selenium

    await page.goto('https://www.facebook.com/');

    await page.screenshot({ path: "screesnhot/Facebook123.png" });

});