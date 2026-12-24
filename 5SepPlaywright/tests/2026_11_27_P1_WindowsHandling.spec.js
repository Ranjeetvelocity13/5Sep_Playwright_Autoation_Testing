import { test, expect } from "@playwright/test";

test("Get all opend windows", async ({ browser }) => {

    //Create browser context
    const context = await browser.newContext();

    //Open first tab
    const page1 = await context.newPage();
    await page1.goto("https://www.google.com/");

    //open second tab
    const page2 = await context.newPage();
    await page2.goto("https://www.facebook.com/");

    const page3 = await context.newPage();
    await page3.goto("https://demo.automationtesting.in/Register.html");

    const page4 = await context.newPage();
    const allPages = context.pages();

    console.log("Total Tabs :", allPages.length);

    await page3.waitForTimeout(5000);
});


test.only("WindwHanding - seprate window", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Windows.html");

    console.log("Parent Page title :", page.title());

    console.log("Parent page URL :", page.url());

    await expect(page).toHaveTitle(/Frames & windows/);
    // await page.pause();
    // await page.locator('//a[@href="#Seperate"]');
    await page.getByRole('link', { name: 'Open New Seperate Windows' }).click();


    console.log("Seprate window tabe selected");

    const [page1] = await Promise.all([
        page.waitForEvent('popup'),
        await page.getByRole('button', { name: 'click' }).click()
    ]);

    console.log("Child Page title :", await page1.title());

    console.log("child page URL :", page1.url());

    await expect(page1).toHaveTitle(/Selenium/);

    let restult = await page1.locator('//a[@href="/documentation"]').isVisible();
    console.log(restult);

    // await page1.close();

    await page.bringToFront();

    await page.waitForTimeout(8000);

    await page1.bringToFront();

    await page.waitForTimeout(8000);


});