import { test, expect } from "@playwright/test";

test("Window Handling", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //Store parent page refer

    const parentPage = page;

    //get cuurent browser context
    const context = page.context();

    console.log("Parent page title :", await parentPage.title());
    console.log("Parent page URL :", await parentPage.url);
    console.log("Total Windows :", await context.pages().length);

    //LinkedinPage  child woindow

    const [linkdinPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link').first().click()
    ]);

    console.log("LinkedIn Open");
    console.log("LinkedIn page title :", await linkdinPage.title());
    console.log("LinkedIn page URL :", await linkdinPage.url());

    // getByRole('link').nth(1);
    // getByRole('link').nth(2);
    // getByRole('link').nth(3)

    const [facebookPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link').nth(1).click()
    ]);

    console.log("facebookPage Open");
    console.log("facebookPage page title :", await facebookPage.title());
    console.log("facebookPage page URL :", await facebookPage.url());

    const [twitterPage] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link').nth(2).click()
    ]);


    console.log("twitterPage Open");
    console.log("twitterPage page title :", await twitterPage.title());
    console.log("twitterPage page URL :", await twitterPage.url());

    const [youTubePage] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('link').nth(3).click()
    ]);


    console.log("youTubePage Open");
    console.log("youTubePage page title :", await youTubePage.title());
    console.log("youTubePage page URL :", await youTubePage.url());

    //Print total wondows

    console.log("Total Open windows ", context.pages().length);
    // await page.waitForTimeout(3000);
    //PAge[0] = Parent 
    //p1 - lin
    //p2 - face
    //p3 - tw
    //p4 0 you

    //loop throguth all windows

    const pages = context.pages();
    for (let i = 0; i < pages.length; i++) {

        console.log("--------------------------------");

        console.log(`Windows ${i + 1}`);
        console.log(`Tital :`, await pages[i].title());
        console.log("URL", pages[i].url());

        console.log("--------------------------------");
    };

    await expect(linkdinPage).toHaveURL(/linkedin/);
    await expect(facebookPage).toHaveURL(/facebook/);
    await expect(twitterPage).toHaveURL(/twitter/);
    await expect(youTubePage).toHaveURL(/youTube/);

    //Bring child windwo to Front

    await linkdinPage.bringToFront();
    await page.waitForTimeout(3000);
    console.log("Linkedin wndow Focues");

    await facebookPage.bringToFront();
    await page.waitForTimeout(3000);
    console.log("Linkedin wndow Focues");

    await twitterPage.bringToFront();
    await page.waitForTimeout(3000);
    console.log("Linkedin wndow Focues");

    await youTubePage.bringToFront();
    await page.waitForTimeout(3000);
    console.log("Linkedin wndow Focues");

    await parentPage.bringToFront();
    await page.waitForTimeout(3000);
    console.log("Linkedin wndow Focues");

    await youTubePage.close();
    await twitterPage.close();
    await facebookPage.close();
    await linkdinPage.close();

    console.log("Total Open windows after closing", context.pages().length);

    await page.waitForTimeout(5000);
});