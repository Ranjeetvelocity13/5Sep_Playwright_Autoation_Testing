import { test, expect } from "@playwright/test";

// ======================================================
// HANDLING DYNAMIC DROPDOWN IN PLAYWRIGHT
// ======================================================

/*
THEORY:

What is a Dynamic Dropdown?

A dynamic dropdown displays suggestions based on the
text entered by the user.

Example:
1. Open Wikipedia.
2. Enter "Cricket world cup" in the search box.
3. Application displays matching suggestions.
4. Select the required suggestion.

Difference between Static and Dynamic Dropdown:

Static Dropdown:
- Created using HTML <select> and <option> tags.
- Handled using selectOption().
- Example: Country dropdown.

Dynamic Dropdown:
- Usually created using <div>, <ul>, <li>, etc.
- Suggestions appear dynamically based on user input.
- Handled using click(), locator(), and other methods.
- Example: Google search suggestions.

IMPORTANT PLAYWRIGHT METHODS:

1. locator()
   Locates one or multiple matching elements.

2. fill()
   Enters text into an input field.

3. allTextContents()
   Retrieves text content from all matching elements.
   Returns an array of strings.

4. first()
   Returns the first matching element.

5. nth(index)
   Returns an element using its index.
   Index starts from 0.

6. click()
   Clicks the selected suggestion.

7. toBeVisible()
   Verifies that an element is visible.

8. toHaveURL()
   Verifies the current page URL.

9. expect()
   Used to validate expected results.

SELENIUM vs PLAYWRIGHT:

Selenium:
findElement()  - Returns a single WebElement.
findElements() - Returns a list of WebElements.

Playwright:
locator() - Creates a locator that can match one or
            multiple elements.
count()   - Returns the number of matching elements.

IMPORTANT:
- Dynamic suggestions may take time to appear.
- Prefer auto-waiting assertions instead of fixed waits.
- Always verify that the required suggestion is available.
- Use break to stop the loop after finding the matching
  suggestion.
*/


// ======================================================
// EXAMPLE: WIKIPEDIA DYNAMIC SEARCH DROPDOWN
// ======================================================

test("Handle Dynamic Dropdown", async ({ page }) => {

   // Step 1: Open Wikipedia
   await page.goto("https://www.wikipedia.org/");

   // Step 2: Enter search text
   await page.locator("#searchInput").fill("Cricket world cup");

   // Step 3: Locate all dynamic suggestions
   const suggestedOption = page.locator(".suggestion-text");

   // Step 4: Verify suggestions are displayed
   await expect(suggestedOption.first()).toBeVisible();

   // Step 5: Get all available suggestion texts
   const allResult = await suggestedOption.allTextContents();

   console.log("Available Options:", allResult);

   // Step 6: Verify at least one suggestion is available
   expect(allResult.length).toBeGreaterThan(0);

   // Step 7: Iterate through all suggestions
   for (let i = 0; i < allResult.length; i++) {

      // Remove unnecessary spaces
      const suggestion = allResult[i].trim();

      console.log(`Checking: ${suggestion}`);

      // Check whether suggestion contains required text
      if (suggestion.toLowerCase().includes("cricket world cup")) {

         console.log(`Match Found: ${suggestion}`);

         // Click matching suggestion
         await suggestedOption.nth(i).click();

         // Stop the loop after selecting the suggestion
         break;
      }
   }

   // Step 8: Verify navigation to Cricket World Cup page
   await expect(page).toHaveURL(/Cricket_World_Cup/);

   console.log("Cricket World Cup page opened successfully");

});


// ======================================================
// IMPORTANT POINTS FOR STUDENTS
// ======================================================

/*
1. Dynamic dropdowns display suggestions based on
   the entered search text.

2. selectOption() is generally not used for custom
   dynamic dropdowns.

3. Use locator() to identify suggestion elements.

4. allTextContents() retrieves all suggestion texts.

5. Use a for loop to iterate through suggestions.

6. Use toLowerCase() for case-insensitive comparison.

7. Use includes() to check whether the required text
   is present in a suggestion.

8. Use nth(i) to select a particular suggestion.

9. Use click() to select the required option.

10. Use break to stop the loop after finding the match.

11. Prefer Playwright's auto-waiting and assertions
    instead of unnecessary waitForTimeout().

12. Verify the final page URL after selecting a
    suggestion.
*/


// ======================================================
// INTERVIEW QUESTIONS
// ======================================================

/*
Q1. What is a dynamic dropdown?

Answer:
A dynamic dropdown displays suggestions based on
the text entered by the user.

Q2. How do you handle a dynamic dropdown in Playwright?

Answer:
Locate the suggestion elements, retrieve their text,
identify the required option, and click it.

Q3. What is the difference between selectOption()
    and click()?

Answer:
selectOption() is used for native HTML select elements.
click() is commonly used to select options from custom
dropdowns.

Q4. What is allTextContents()?

Answer:
It retrieves the text content of all matching elements
and returns an array of strings.

Q5. What is the use of nth()?

Answer:
It locates an element using its zero-based index.

Q6. Why do we use break inside a loop?

Answer:
To stop loop execution once the required suggestion
has been found and selected.

Q7. What is the difference between count() and
    allTextContents()?

Answer:
count() returns the number of matching elements.
allTextContents() returns the text of all matching
elements as an array.

Q8. Why should we avoid waitForTimeout()?

Answer:
Fixed waits unnecessarily delay execution and may
still be insufficient if the application is slow.
Playwright provides auto-waiting and web-first
assertions.
*/