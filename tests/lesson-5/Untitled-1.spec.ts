import { test } from '@playwright/test';

test("Bài học 4: Personal note (Cách 2)", async ({ page }) => {

    await test.step("Vào trang VnExpress lấy data", async () => {
        await page.goto("https://vnexpress.net/khoa-hoc-cong-nghe");

        const articles = [] ;
        // const articleElements = page.locator('article.item-news');

        const articleElements_1 = page.locator('article.item-news');
        const title1 = await articleElements_1.nth(1).locator('.title-news').innerText();
        console.log(title1);

        const articleElements_2 = page.locator('article.item-news');
        const title2 = await articleElements_2.nth(7).locator('.title-news').innerText();

        // locator('article.item-news').nth(7).locator('.title-news')
        console.log(title2);

});
});
