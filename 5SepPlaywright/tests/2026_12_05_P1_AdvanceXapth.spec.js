/*Advanced XPath – XPath Axes in Playwright
XPath Axes are used to navigate between elements in the DOM (Document Object Model). They help us locate elements based on their relationship with other elements.

1. Types of XPath Axes
1. Parent
2. Child
3. Following-sibling
4. Preceding-sibling
5. Descendant
6. Ancestor
7. Following
8. Preceding

2. XPath syntax


1. Parent Axis
   //input[@id='username']/parent::div

2. Child Axis
   //div[@id='loginForm']/child::input

3. Following-sibling Axis
   //label[text()='Username']/following-sibling::input

4. Preceding-sibling Axis
   //input[@id='username']/preceding-sibling::label

5. Descendant Axis
   //div[@id='loginForm']/descendant::input

6. Ancestor Axis
   //input[@id='username']/ancestor::form

7. Following Axis
   //input[@id='username']/following::button

8. Preceding Axis
   //button[@id='loginButton']/preceding::input

9. Parent using shortcut
   //input[@id='username']/..

10. Child using direct path
   //div[@id='loginForm']/input

*/

/*
2. XPath syntax

1. Parent Axis
   //input[@id='username']/parent::div

2. Child Axis
   //div[@id='loginForm']/child::input

3. Following-sibling Axis
   //label[text()='Username']/following-sibling::input

4. Preceding-sibling Axis
   //input[@id='username']/preceding-sibling::label

5. Descendant Axis
   //div[@id='loginForm']/descendant::input

6. Ancestor Axis
   //input[@id='username']/ancestor::form

7. Following Axis
   //input[@id='username']/following::button

8. Preceding Axis
   //button[@id='loginButton']/preceding::input

9. Parent using shortcut
   //input[@id='username']/..

10. Child using direct path
   //div[@id='loginForm']/input



3. Explanation of each XPath Axis
1. Parent Axis – parent::
- Selects the immediate parent of the current element.
- Example:
//input[@id='username']/parent::div


2. Child Axis – child::
- Selects the direct child elements of the current element.
- Example:
//div[@id='loginForm']/child::input


3. Following-sibling Axis – following-sibling::
- Selects all following siblings of the current element.
- Siblings share the same parent.
- Example:
//label[text()='Username']/following-sibling::input


4. Preceding-sibling Axis – preceding-sibling::
- Selects all preceding siblings of the current element.
- Example:
//input[@id='username']/preceding-sibling::label


5. Descendant Axis – descendant::
- Selects all descendants at any depth inside the current element.
- Example:
//div[@id='loginForm']/descendant::input


6. Ancestor Axis – ancestor::
- Selects all ancestors of the current element, including its parent, grandparent, and higher-level elements.
- Example:
//input[@id='username']/ancestor::form


7. Following Axis – following::
- Selects elements that appear after the closing tag of the current element in document order.
- Excludes descendants.
- Example:
//input[@id='username']/following::button


8. Preceding Axis – preceding::
- Selects elements that appear before the opening tag of the current element in document order.
- Excludes ancestors.
- Example:
//button[@id='loginButton']/preceding::input


4. Important XPath shortcuts
XPath	Meaning
..	Parent element
.	Current element
/	Direct child
//	Descendant at any depth
parent::	Immediate parent
child::	Direct children
following-sibling::	Following siblings
preceding-sibling::	Preceding siblings

Important difference:
//input[@id='username']/parent::div

Selects the immediate parent div.
//input[@id='username']/ancestor::div


Selects all ancestor div elements.
//input[@id='username']/..
*/

import { test, expect } from "@playwright/test";

test("XPath Axes Examples", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Parent Axis
    const parent = page.locator('//input[@name="username"]/parent::div');
    await expect(parent).toBeVisible();

    // Child Axis
    const child = page.locator('//form/descendant::input');

    // Following-sibling Axis
    const following = page.locator('//input[@name="username"]/following-sibling::*');

    // Preceding-sibling Axis
    const preceding = page.locator('//input[@name="password"]/preceding-sibling::*');

    // Ancestor Axis
    const ancestor = page.locator('//input[@name="username"]/ancestor::form');

    // Descendant Axis
    const descendants = page.locator('//form/descendant::input');

    // Following Axis
    const followingElements = page.locator('//input[@name="username"]/following::button');

    // Preceding Axis
    const precedingElements = page.locator('//button[@type="submit"]/preceding::input');

    console.log("Parent count:", await parent.count());
    console.log("Child count:", await child.count());
    console.log("Following sibling count:", await following.count());
    console.log("Preceding sibling count:", await preceding.count());
    console.log("Ancestor count:", await ancestor.count());
    console.log("Descendant count:", await descendants.count());
    console.log("Following count:", await followingElements.count());
    console.log("Preceding count:", await precedingElements.count());

});

/*  Normalize - space() in XPath – Playwright
 normalize-space() is an XPath function used to remove leading and trailing spaces and replace multiple consecutive spaces within text with a single space.
It is useful when web elements contain unwanted or inconsistent whitespace.
1. Syntax
//tagname[normalize-space(text())='Expected Text']


Example:
//button[normalize-space(text())='Login']


This locator can match a button whose text contains extra spaces or line breaks around or between words.
2. Without normalize-space()
Suppose the HTML is:
<button>   Login    </button>


Normal XPath:
//button[text()='Login']


May not match
Because the actual text contains extra spaces.
3. With normalize-space()
//button[normalize-space(text())='Login']


Matches
Because XPath normalizes the whitespace before comparing the text.
4. Different examples
//input[normalize-space(@placeholder)='Username']

//button[normalize-space(text())='Login']

//span[normalize-space(.)='Admin']

//div[normalize-space(text())='Welcome']

//label[normalize-space(.)='Employee Name']
*/