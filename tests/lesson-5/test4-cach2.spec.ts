import { test } from '@playwright/test';

test("Bài học 4: Personal note (Cách 2)", async ({ page }) => {

    await test.step("Vào trang VnExpress lấy data", async () => {
        await page.goto("https://vnexpress.net/khoa-hoc-cong-nghe");

        const articles = [] ;
        const articleElements = page.locator('article.item-news');

       // article.item-news>p.description


        // for (let i = 1; i <= 10; i++) {
        //     // const title = await articleElements.nth(i).locator('.title-news').innerText();
        //     // const description = await articleElements.nth(i).locator('p.description').innerText();

        //     const article = articleElements.nth(i);

        //     const title = await article
        //     .locator(".title-news")
        //     .innerText();

        //     const description = await article
        //     .locator(".description")
        //     .innerText();



        //     articles.push({
        //         title: title,
        //         // description: description
        //     });
        // };
        const articleElements_1 = page.locator('article.item-news > .title-news');
        const title = await articleElements_1.nth(1).innerText();

        const articleElements_2 = page.locator('article.item-news');
        const title = await articleElements_1.nth(1).innerText();

            locator('article.item-news').nth(7).locator('.title-news')
        console.log(articles);

    await test.step("Vào playwrightvn > lesson 4", async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.getByRole("link", {name: /Personal notes/}).click();
    });

    await test.step("Thêm mới 10 note có nội dung là tiêu đề và mô tả ngắn lấy từ trang VnExpress trên", async () => {
        for (let i = 0; i < 10; i++) {
            await page.getByTitle("Title").fill(articles[i].title);
            await page.getByTitle("Content").fill(articles[i].description);

            await page.locator('#add-note').click();

        }
    });
});
});
