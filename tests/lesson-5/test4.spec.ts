import { test } from '@playwright/test';

test("Bài học 4: Personal note", async ({ page }) => {
    let titles: string[] = [];
    let contents: string[] = [];

    await test.step("Vào trang VnExpress lấy data", async () => {
        await page.goto("https://vnexpress.net/khoa-hoc-cong-nghe");
        titles = await page.locator('//h3[@class="title-news"]/a').allTextContents();
        contents = await page.locator('//p[@class="description"]/a').allTextContents();
        console.log(titles,contents);
    });

    await test.step("Vào playwrightvn > lesson 4", async () => {
        await page.goto("https://material.playwrightvn.com/");
        await page.getByRole("link", {name: /Personal notes/}).click();
    });
    
    await test.step("Thêm mới 10 note có nội dung là tiêu đề và mô tả ngắn lấy từ trang VnExpress trên", async () => {
        const titleNote = page.getByLabel("Title");
        const contentNote = page.getByLabel("Content");
        for (let i = 0; i < 10; i++) {
        await page
        .locator('//input[@type="text" and @id="note-title"]')
        .fill(titles[i]);

        await page
        .locator('//textarea[@id="note-content"]')
        .fill(contents[i]);

        await page
        .locator('//button[@id="add-note"]')
        .click();
}
    })
})